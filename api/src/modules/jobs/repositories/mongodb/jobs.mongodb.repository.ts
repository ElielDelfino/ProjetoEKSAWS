import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBJobs, JobsDocument } from "./jobs.schema";
import { CreateJobsDto, UpdateJobsDto } from "../../dto";
import { Jobs } from "../../models";
import { JobsRepository } from "../jobs.repository.interface";

@Injectable()
export class JobsMongoDBRepository implements JobsRepository {
  constructor(
    @InjectModel(MongoDBJobs.name)
    private jobsModel: Model<JobsDocument>
  ) {}

  async create(jobsDto: CreateJobsDto, workspace: string, createdBy: string): Promise<Jobs> {
    const jobsData = {
      ...jobsDto,
      workspace,
      createdBy: jobsDto.createdBy || createdBy,
    };
    
    const createdJobs = new this.jobsModel(jobsData);
    const savedJobs = await createdJobs.save();
    return this.transformDocumentToResponse(savedJobs);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Jobs[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.jobsModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.jobsModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let jobssQuery = this.jobsModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      jobssQuery = jobssQuery.skip(skip).limit(limit);
    }
    
    const jobss = await jobssQuery.lean();

    const data = await Promise.all(
      jobss.map(async (jobs) => {
        const base = this.transformDocumentToResponse(jobs);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Jobs> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const jobs = await this.jobsModel.findOne(query).lean();
    if (!jobs) return null;
          return this.transformDocumentToResponse(jobs);
      }

  async update(id: string, jobsDto: UpdateJobsDto, workspace: string): Promise<Jobs> {
    const jobs = await this.jobsModel.findOne({ _id: id, workspace });
    
    if (!jobs) {
      throw new Error(`Jobs with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...jobsDto };

    const updatedJobs = await this.jobsModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedJobs);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const jobs = await this.jobsModel.findOne({ _id: id, workspace });
    
    if (!jobs) {
      throw new Error(`Jobs with id ${id} not found in workspace ${workspace}`);
    }

    await this.jobsModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(jobs: any): Jobs {
    const responseData = {
      ...jobs,
      _id: jobs._id.toString(),
      createdAt: jobs.createdAt instanceof Date 
        ? jobs.createdAt.toISOString() 
        : jobs.createdAt,
      updatedAt: jobs.updatedAt instanceof Date 
        ? jobs.updatedAt.toISOString() 
        : jobs.updatedAt,
    };

    return new Jobs(responseData);
  }

  private async appendRelations(entity: Jobs): Promise<Jobs> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.jobsModel.db;


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new Jobs(entityData);
  }
}
