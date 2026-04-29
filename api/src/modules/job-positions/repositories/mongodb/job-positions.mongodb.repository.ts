import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBJobPositions, JobPositionsDocument } from "./job-positions.schema";
import { CreateJobPositionsDto, UpdateJobPositionsDto } from "../../dto";
import { JobPositions } from "../../models";
import { JobPositionsRepository } from "../job-positions.repository.interface";

@Injectable()
export class JobPositionsMongoDBRepository implements JobPositionsRepository {
  constructor(
    @InjectModel(MongoDBJobPositions.name)
    private jobPositionsModel: Model<JobPositionsDocument>
  ) {}

  async create(jobPositionsDto: CreateJobPositionsDto, workspace: string, createdBy: string): Promise<JobPositions> {
    const jobPositionsData = {
      ...jobPositionsDto,
      workspace,
      createdBy: jobPositionsDto.createdBy || createdBy,
    };
    
    const createdJobPositions = new this.jobPositionsModel(jobPositionsData);
    const savedJobPositions = await createdJobPositions.save();
    return this.transformDocumentToResponse(savedJobPositions);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: JobPositions[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.jobPositionsModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.jobPositionsModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let jobPositionssQuery = this.jobPositionsModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      jobPositionssQuery = jobPositionssQuery.skip(skip).limit(limit);
    }
    
    const jobPositionss = await jobPositionssQuery.lean();

    const data = await Promise.all(
      jobPositionss.map(async (jobPositions) => {
        const base = this.transformDocumentToResponse(jobPositions);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<JobPositions> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const jobPositions = await this.jobPositionsModel.findOne(query).lean();
    if (!jobPositions) return null;
          return this.transformDocumentToResponse(jobPositions);
      }

  async update(id: string, jobPositionsDto: UpdateJobPositionsDto, workspace: string): Promise<JobPositions> {
    const jobPositions = await this.jobPositionsModel.findOne({ _id: id, workspace });
    
    if (!jobPositions) {
      throw new Error(`JobPositions with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...jobPositionsDto };

    const updatedJobPositions = await this.jobPositionsModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedJobPositions);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const jobPositions = await this.jobPositionsModel.findOne({ _id: id, workspace });
    
    if (!jobPositions) {
      throw new Error(`JobPositions with id ${id} not found in workspace ${workspace}`);
    }

    await this.jobPositionsModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(jobPositions: any): JobPositions {
    const responseData = {
      ...jobPositions,
      _id: jobPositions._id.toString(),
      createdAt: jobPositions.createdAt instanceof Date 
        ? jobPositions.createdAt.toISOString() 
        : jobPositions.createdAt,
      updatedAt: jobPositions.updatedAt instanceof Date 
        ? jobPositions.updatedAt.toISOString() 
        : jobPositions.updatedAt,
    };

    return new JobPositions(responseData);
  }

  private async appendRelations(entity: JobPositions): Promise<JobPositions> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.jobPositionsModel.db;


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new JobPositions(entityData);
  }
}
