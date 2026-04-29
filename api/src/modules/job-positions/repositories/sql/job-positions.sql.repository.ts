import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { JobPositionsEntity } from "./job-positions.entity";
import { CreateJobPositionsDto, UpdateJobPositionsDto } from "../../dto";
import { JobPositions } from "../../models";
import { JobPositionsRepository } from "../job-positions.repository.interface";

@Injectable()
export class JobPositionsSQLRepository implements JobPositionsRepository {
  constructor(
    @InjectRepository(JobPositionsEntity)
    private jobPositionsRepository: Repository<JobPositionsEntity>
  ) {}

  async create(jobPositionsDto: CreateJobPositionsDto, workspace: string, createdBy: string): Promise<JobPositions> {
    const jobPositionsData = {
      ...jobPositionsDto,
      workspace,
      createdBy: jobPositionsDto.createdBy || createdBy,
    };
    
    const savedJobPositions = await this.jobPositionsRepository.save(jobPositionsData as unknown as JobPositionsEntity);
    return this.findById(savedJobPositions.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: JobPositions[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.jobPositionsRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.jobPositionsRepository.metadata;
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
    
    const jobPositionss = await this.jobPositionsRepository.find(findOptions);

    const data = jobPositionss.map((jobPositions) =>
      this.transformEntityToResponse(jobPositions)
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<JobPositions> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const jobPositions = await this.jobPositionsRepository.findOne({ 
      where: whereCondition
    });
    if (!jobPositions) return null;
    return this.transformEntityToResponse(jobPositions);
  }

  async update(id: string, jobPositionsDto: UpdateJobPositionsDto, workspace: string): Promise<JobPositions> {
    const jobPositions = await this.jobPositionsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!jobPositions) {
      throw new Error(`JobPositions with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...jobPositionsDto };

    await this.jobPositionsRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const jobPositions = await this.jobPositionsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!jobPositions) {
      throw new Error(`JobPositions with id ${id} not found in workspace ${workspace}`);
    }

    await this.jobPositionsRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(jobPositions: JobPositionsEntity): JobPositions {
    const responseData = {
      ...jobPositions,
      _id: jobPositions.id.toString(),
      createdAt: jobPositions.createdAt instanceof Date 
        ? jobPositions.createdAt.toISOString() 
        : jobPositions.createdAt,
      updatedAt: jobPositions.updatedAt instanceof Date 
        ? jobPositions.updatedAt.toISOString() 
        : jobPositions.updatedAt,
    };

    return new JobPositions(responseData);
  }

}
