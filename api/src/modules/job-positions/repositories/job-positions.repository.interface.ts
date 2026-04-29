import { CreateJobPositionsDto, UpdateJobPositionsDto } from "../dto";
import { JobPositions } from "../models";

export interface JobPositionsRepository {
  create(jobPositionsDto: CreateJobPositionsDto, workspace: string, createdBy: string): Promise<JobPositions>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: JobPositions[], total: number }>;
  findById(id: string, workspace: string | null): Promise<JobPositions | null>;
  update(id: string, jobPositionsDto: UpdateJobPositionsDto, workspace: string): Promise<JobPositions | null>;
  delete(id: string, workspace: string): Promise<void>;
}
