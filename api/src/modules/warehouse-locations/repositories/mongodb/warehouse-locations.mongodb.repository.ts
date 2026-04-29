import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBWarehouseLocations, WarehouseLocationsDocument } from "./warehouse-locations.schema";
import { CreateWarehouseLocationsDto, UpdateWarehouseLocationsDto } from "../../dto";
import { WarehouseLocations } from "../../models";
import { WarehouseLocationsRepository } from "../warehouse-locations.repository.interface";

@Injectable()
export class WarehouseLocationsMongoDBRepository implements WarehouseLocationsRepository {
  constructor(
    @InjectModel(MongoDBWarehouseLocations.name)
    private warehouseLocationsModel: Model<WarehouseLocationsDocument>
  ) {}

  async create(warehouseLocationsDto: CreateWarehouseLocationsDto, workspace: string, createdBy: string): Promise<WarehouseLocations> {
    const warehouseLocationsData = {
      ...warehouseLocationsDto,
      workspace,
      createdBy: warehouseLocationsDto.createdBy || createdBy,
    };
    
    const createdWarehouseLocations = new this.warehouseLocationsModel(warehouseLocationsData);
    const savedWarehouseLocations = await createdWarehouseLocations.save();
    return this.transformDocumentToResponse(savedWarehouseLocations);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: WarehouseLocations[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.warehouseLocationsModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.warehouseLocationsModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let warehouseLocationssQuery = this.warehouseLocationsModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      warehouseLocationssQuery = warehouseLocationssQuery.skip(skip).limit(limit);
    }
    
    const warehouseLocationss = await warehouseLocationssQuery.lean();

    const data = await Promise.all(
      warehouseLocationss.map(async (warehouseLocations) => {
        const base = this.transformDocumentToResponse(warehouseLocations);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<WarehouseLocations> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const warehouseLocations = await this.warehouseLocationsModel.findOne(query).lean();
    if (!warehouseLocations) return null;
          return this.transformDocumentToResponse(warehouseLocations);
      }

  async update(id: string, warehouseLocationsDto: UpdateWarehouseLocationsDto, workspace: string): Promise<WarehouseLocations> {
    const warehouseLocations = await this.warehouseLocationsModel.findOne({ _id: id, workspace });
    
    if (!warehouseLocations) {
      throw new Error(`WarehouseLocations with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...warehouseLocationsDto };

    const updatedWarehouseLocations = await this.warehouseLocationsModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedWarehouseLocations);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const warehouseLocations = await this.warehouseLocationsModel.findOne({ _id: id, workspace });
    
    if (!warehouseLocations) {
      throw new Error(`WarehouseLocations with id ${id} not found in workspace ${workspace}`);
    }

    await this.warehouseLocationsModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(warehouseLocations: any): WarehouseLocations {
    const responseData = {
      ...warehouseLocations,
      _id: warehouseLocations._id.toString(),
      createdAt: warehouseLocations.createdAt instanceof Date 
        ? warehouseLocations.createdAt.toISOString() 
        : warehouseLocations.createdAt,
      updatedAt: warehouseLocations.updatedAt instanceof Date 
        ? warehouseLocations.updatedAt.toISOString() 
        : warehouseLocations.updatedAt,
    };

    return new WarehouseLocations(responseData);
  }

  private async appendRelations(entity: WarehouseLocations): Promise<WarehouseLocations> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.warehouseLocationsModel.db;


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new WarehouseLocations(entityData);
  }
}
