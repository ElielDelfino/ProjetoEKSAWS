import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBAppointmentByAis, AppointmentByAisDocument } from "./appointment-by-ais.schema";
import { CreateAppointmentByAisDto, UpdateAppointmentByAisDto } from "../../dto";
import { AppointmentByAis } from "../../models";
import { AppointmentByAisRepository } from "../appointment-by-ais.repository.interface";

@Injectable()
export class AppointmentByAisMongoDBRepository implements AppointmentByAisRepository {
  constructor(
    @InjectModel(MongoDBAppointmentByAis.name)
    private appointmentByAisModel: Model<AppointmentByAisDocument>
  ) {}

  async create(appointmentByAisDto: CreateAppointmentByAisDto, workspace: string, createdBy: string): Promise<AppointmentByAis> {
    const appointmentByAisData = {
      ...appointmentByAisDto,
      workspace,
      createdBy: appointmentByAisDto.createdBy || createdBy,
    };
    
    const createdAppointmentByAis = new this.appointmentByAisModel(appointmentByAisData);
    const savedAppointmentByAis = await createdAppointmentByAis.save();
    return this.transformDocumentToResponse(savedAppointmentByAis);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: AppointmentByAis[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.appointmentByAisModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.appointmentByAisModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let appointmentByAissQuery = this.appointmentByAisModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      appointmentByAissQuery = appointmentByAissQuery.skip(skip).limit(limit);
    }
    
    const appointmentByAiss = await appointmentByAissQuery.lean();

    const data = await Promise.all(
      appointmentByAiss.map(async (appointmentByAis) => {
        const base = this.transformDocumentToResponse(appointmentByAis);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<AppointmentByAis> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const appointmentByAis = await this.appointmentByAisModel.findOne(query).lean();
    if (!appointmentByAis) return null;
          const transformedappointmentByAis = this.transformDocumentToResponse(appointmentByAis);
      return this.appendRelations(transformedappointmentByAis);
      }

  async update(id: string, appointmentByAisDto: UpdateAppointmentByAisDto, workspace: string): Promise<AppointmentByAis> {
    const appointmentByAis = await this.appointmentByAisModel.findOne({ _id: id, workspace });
    
    if (!appointmentByAis) {
      throw new Error(`AppointmentByAis with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...appointmentByAisDto };

    const updatedAppointmentByAis = await this.appointmentByAisModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedAppointmentByAis);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const appointmentByAis = await this.appointmentByAisModel.findOne({ _id: id, workspace });
    
    if (!appointmentByAis) {
      throw new Error(`AppointmentByAis with id ${id} not found in workspace ${workspace}`);
    }

    await this.appointmentByAisModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(appointmentByAis: any): AppointmentByAis {
    const responseData: any = {
      ...appointmentByAis,
      _id: appointmentByAis._id.toString(),
      createdAt: appointmentByAis.createdAt instanceof Date 
        ? appointmentByAis.createdAt.toISOString() 
        : appointmentByAis.createdAt,
      updatedAt: appointmentByAis.updatedAt instanceof Date 
        ? appointmentByAis.updatedAt.toISOString() 
        : appointmentByAis.updatedAt,
    };

    return new AppointmentByAis(responseData);
  }

  private async appendRelations(entity: AppointmentByAis): Promise<AppointmentByAis> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.appointmentByAisModel.db;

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
              const model = connection.model('MongoDBPersonByAis');
              const relatedDocument = await model.findById(itemData['involvedPersonId']).lean();
              if (relatedDocument) {
                itemData['involvedPerson'] = relatedDocument;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação involved.involvedPersonId:`, error);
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
    return new AppointmentByAis(entityData);
  }
}
