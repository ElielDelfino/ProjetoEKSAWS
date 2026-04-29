import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBServices, ServicesDocument } from "./services.schema";
import { CreateServicesDto, UpdateServicesDto } from "../../dto";
import { Services } from "../../models";
import { ServicesRepository } from "../services.repository.interface";

@Injectable()
export class ServicesMongoDBRepository implements ServicesRepository {
  constructor(
    @InjectModel(MongoDBServices.name)
    private servicesModel: Model<ServicesDocument>
  ) {}

  async create(servicesDto: CreateServicesDto, workspace: string, createdBy: string): Promise<Services> {
    const servicesData = {
      ...servicesDto,
      workspace,
      createdBy: servicesDto.createdBy || createdBy,
    };
    
    const createdServices = new this.servicesModel(servicesData);
    const savedServices = await createdServices.save();
    return this.transformDocumentToResponse(savedServices);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Services[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.servicesModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.servicesModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let servicessQuery = this.servicesModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      servicessQuery = servicessQuery.skip(skip).limit(limit);
    }
    
    const servicess = await servicessQuery.lean();

    const data = await Promise.all(
      servicess.map(async (services) => {
        const base = this.transformDocumentToResponse(services);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Services> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const services = await this.servicesModel.findOne(query).lean();
    if (!services) return null;
          return this.transformDocumentToResponse(services);
      }

  async update(id: string, servicesDto: UpdateServicesDto, workspace: string): Promise<Services> {
    const services = await this.servicesModel.findOne({ _id: id, workspace });
    
    if (!services) {
      throw new Error(`Services with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...servicesDto };

    const updatedServices = await this.servicesModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedServices);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const services = await this.servicesModel.findOne({ _id: id, workspace });
    
    if (!services) {
      throw new Error(`Services with id ${id} not found in workspace ${workspace}`);
    }

    await this.servicesModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(services: any): Services {
    const responseData = {
      ...services,
      _id: services._id.toString(),
      createdAt: services.createdAt instanceof Date 
        ? services.createdAt.toISOString() 
        : services.createdAt,
      updatedAt: services.updatedAt instanceof Date 
        ? services.updatedAt.toISOString() 
        : services.updatedAt,
    };

    return new Services(responseData);
  }

  private async appendRelations(entity: Services): Promise<Services> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.servicesModel.db;


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new Services(entityData);
  }
}
