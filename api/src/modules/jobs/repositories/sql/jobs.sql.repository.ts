import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { JobsEntity } from "./jobs.entity";
import { CreateJobsDto, UpdateJobsDto } from "../../dto";
import { Jobs } from "../../models";
import { JobsRepository } from "../jobs.repository.interface";

@Injectable()
export class JobsSQLRepository implements JobsRepository {
  constructor(
    @InjectRepository(JobsEntity)
    private jobsRepository: Repository<JobsEntity>
  ) {}

  async create(jobsDto: CreateJobsDto, workspace: string, createdBy: string): Promise<Jobs> {
    const jobsData = {
      ...jobsDto,
      workspace,
      createdBy: jobsDto.createdBy || createdBy,
    };
    
    const savedJobs = await this.jobsRepository.save(jobsData as unknown as JobsEntity);
    return this.findById(savedJobs.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Jobs[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.jobsRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.jobsRepository.metadata;
      const fieldExists = metadata.columns.find(column => column.propertyName === sort.field);
      if (fieldExists) {
        orderObject = { [sort.field]: sort.direction.toUpperCase() };
      }
    }
    
    const findOptions: any = { 
      where: whereCondition,
      order: orderObject
    };
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      findOptions.skip = skip;
      findOptions.take = limit;
    }
    
    const jobss = await this.jobsRepository.find(findOptions);

    const data = jobss.map((jobs) =>
      this.transformEntityToResponse(jobs)
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Jobs> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const jobs = await this.jobsRepository.findOne({ 
      where: whereCondition
    });
    if (!jobs) return null;
    return this.transformEntityToResponse(jobs);
  }

  async update(id: string, jobsDto: UpdateJobsDto, workspace: string): Promise<Jobs> {
    const jobs = await this.jobsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!jobs) {
      throw new Error(`Jobs with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...jobsDto };

    await this.jobsRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const jobs = await this.jobsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!jobs) {
      throw new Error(`Jobs with id ${id} not found in workspace ${workspace}`);
    }

    await this.jobsRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(jobs: JobsEntity): Jobs {
    const responseData = {
      ...jobs,
      _id: jobs.id.toString(),
      createdAt: jobs.createdAt instanceof Date 
        ? jobs.createdAt.toISOString() 
        : jobs.createdAt,
      updatedAt: jobs.updatedAt instanceof Date 
        ? jobs.updatedAt.toISOString() 
        : jobs.updatedAt,
    };

    return new Jobs(responseData);
  }

}
