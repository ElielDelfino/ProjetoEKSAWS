import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBAppointments, AppointmentsDocument } from "./appointments.schema";
import { CreateAppointmentsDto, UpdateAppointmentsDto } from "../../dto";
import { Appointments } from "../../models";
import { AppointmentsRepository } from "../appointments.repository.interface";

@Injectable()
export class AppointmentsMongoDBRepository implements AppointmentsRepository {
  constructor(
    @InjectModel(MongoDBAppointments.name)
    private appointmentsModel: Model<AppointmentsDocument>
  ) {}

  async create(appointmentsDto: CreateAppointmentsDto, workspace: string, createdBy: string): Promise<Appointments> {
    const appointmentsData = {
      ...appointmentsDto,
      workspace,
      createdBy: appointmentsDto.createdBy || createdBy,
    };
    
    const createdAppointments = new this.appointmentsModel(appointmentsData);
    const savedAppointments = await createdAppointments.save();
    return this.transformDocumentToResponse(savedAppointments);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Appointments[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.appointmentsModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.appointmentsModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let appointmentssQuery = this.appointmentsModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      appointmentssQuery = appointmentssQuery.skip(skip).limit(limit);
    }
    
    const appointmentss = await appointmentssQuery.lean();

    const data = await Promise.all(
      appointmentss.map(async (appointments) => {
        const base = this.transformDocumentToResponse(appointments);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Appointments> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const appointments = await this.appointmentsModel.findOne(query).lean();
    if (!appointments) return null;
          const transformedappointments = this.transformDocumentToResponse(appointments);
      return this.appendRelations(transformedappointments);
      }

  async update(id: string, appointmentsDto: UpdateAppointmentsDto, workspace: string): Promise<Appointments> {
    const appointments = await this.appointmentsModel.findOne({ _id: id, workspace });
    
    if (!appointments) {
      throw new Error(`Appointments with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...appointmentsDto };

    const updatedAppointments = await this.appointmentsModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedAppointments);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const appointments = await this.appointmentsModel.findOne({ _id: id, workspace });
    
    if (!appointments) {
      throw new Error(`Appointments with id ${id} not found in workspace ${workspace}`);
    }

    await this.appointmentsModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(appointments: any): Appointments {
    const responseData: any = {
      ...appointments,
      _id: appointments._id.toString(),
      createdAt: appointments.createdAt instanceof Date 
        ? appointments.createdAt.toISOString() 
        : appointments.createdAt,
      updatedAt: appointments.updatedAt instanceof Date 
        ? appointments.updatedAt.toISOString() 
        : appointments.updatedAt,
    };

    return new Appointments(responseData);
  }

  private async appendRelations(entity: Appointments): Promise<Appointments> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.appointmentsModel.db;

    if (entityData['availabilityScheduleId']) {
      try {
        const model = connection.model('MongoDBAvailabilitySchedules');
        const relatedDocument = await model.findById(entityData['availabilityScheduleId']).lean();
        if (relatedDocument) {
          entityData['availabilitySchedule'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação availabilityScheduleId:`, error);
      }
    }

    if (Array.isArray(entityData['involved'])) {
      entityData['involved'] = await Promise.all(
        (entityData['involved'] as any[]).map(async (item: any) => {
          const itemData: any = { ...item };
          if (itemData['involvedPersonId']) {
            try {
              const model = connection.model('MongoDBPeople');
              const relatedDocument = await model.findById(itemData['involvedPersonId']).lean();
              if (relatedDocument) {
                itemData['involvedPerson'] = relatedDocument;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação involved.involvedPersonId:`, error);
            }
          }
          if (itemData['involvedCompanyId']) {
            try {
              const model = connection.model('MongoDBCompanies');
              const relatedDocument = await model.findById(itemData['involvedCompanyId']).lean();
              if (relatedDocument) {
                itemData['involvedCompany'] = relatedDocument;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação involved.involvedCompanyId:`, error);
            }
          }
          return itemData;
        })
      );
    }


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new Appointments(entityData);
  }
}
