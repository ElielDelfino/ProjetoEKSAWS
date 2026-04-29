import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBAvailabilitySchedules, AvailabilitySchedulesDocument } from "./availability-schedules.schema";
import { CreateAvailabilitySchedulesDto, UpdateAvailabilitySchedulesDto } from "../../dto";
import { AvailabilitySchedules } from "../../models";
import { AvailabilitySchedulesRepository } from "../availability-schedules.repository.interface";

@Injectable()
export class AvailabilitySchedulesMongoDBRepository implements AvailabilitySchedulesRepository {
  constructor(
    @InjectModel(MongoDBAvailabilitySchedules.name)
    private availabilitySchedulesModel: Model<AvailabilitySchedulesDocument>
  ) {}

  async create(availabilitySchedulesDto: CreateAvailabilitySchedulesDto, workspace: string, createdBy: string): Promise<AvailabilitySchedules> {
    const availabilitySchedulesData = {
      ...availabilitySchedulesDto,
      workspace,
      createdBy: availabilitySchedulesDto.createdBy || createdBy,
    };
    
    const createdAvailabilitySchedules = new this.availabilitySchedulesModel(availabilitySchedulesData);
    const savedAvailabilitySchedules = await createdAvailabilitySchedules.save();
    return this.transformDocumentToResponse(savedAvailabilitySchedules);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: AvailabilitySchedules[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.availabilitySchedulesModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.availabilitySchedulesModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let availabilitySchedulessQuery = this.availabilitySchedulesModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      availabilitySchedulessQuery = availabilitySchedulessQuery.skip(skip).limit(limit);
    }
    
    const availabilityScheduless = await availabilitySchedulessQuery.lean();

    const data = await Promise.all(
      availabilityScheduless.map(async (availabilitySchedules) => {
        const base = this.transformDocumentToResponse(availabilitySchedules);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<AvailabilitySchedules> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const availabilitySchedules = await this.availabilitySchedulesModel.findOne(query).lean();
    if (!availabilitySchedules) return null;
          const transformedavailabilitySchedules = this.transformDocumentToResponse(availabilitySchedules);
      return this.appendRelations(transformedavailabilitySchedules);
      }

  async update(id: string, availabilitySchedulesDto: UpdateAvailabilitySchedulesDto, workspace: string): Promise<AvailabilitySchedules> {
    const availabilitySchedules = await this.availabilitySchedulesModel.findOne({ _id: id, workspace });
    
    if (!availabilitySchedules) {
      throw new Error(`AvailabilitySchedules with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...availabilitySchedulesDto };

    const updatedAvailabilitySchedules = await this.availabilitySchedulesModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedAvailabilitySchedules);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const availabilitySchedules = await this.availabilitySchedulesModel.findOne({ _id: id, workspace });
    
    if (!availabilitySchedules) {
      throw new Error(`AvailabilitySchedules with id ${id} not found in workspace ${workspace}`);
    }

    await this.availabilitySchedulesModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(availabilitySchedules: any): AvailabilitySchedules {
    const responseData: any = {
      ...availabilitySchedules,
      _id: availabilitySchedules._id.toString(),
      createdAt: availabilitySchedules.createdAt instanceof Date 
        ? availabilitySchedules.createdAt.toISOString() 
        : availabilitySchedules.createdAt,
      updatedAt: availabilitySchedules.updatedAt instanceof Date 
        ? availabilitySchedules.updatedAt.toISOString() 
        : availabilitySchedules.updatedAt,
    };

    return new AvailabilitySchedules(responseData);
  }

  private async appendRelations(entity: AvailabilitySchedules): Promise<AvailabilitySchedules> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.availabilitySchedulesModel.db;

    if (entityData['personId']) {
      try {
        const model = connection.model('MongoDBPeople');
        const relatedDocument = await model.findById(entityData['personId']).lean();
        if (relatedDocument) {
          entityData['person'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação personId:`, error);
      }
    }


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new AvailabilitySchedules(entityData);
  }
}
