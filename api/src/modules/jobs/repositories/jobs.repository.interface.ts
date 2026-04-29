import { CreateJobsDto, UpdateJobsDto } from "../dto";
import { Jobs } from "../models";

export interface JobsRepository {
  create(jobsDto: CreateJobsDto, workspace: string, createdBy: string): Promise<Jobs>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Jobs[], total: number }>;
  findById(id: string, workspace: string | null): Promise<Jobs | null>;
  update(id: string, jobsDto: UpdateJobsDto, workspace: string): Promise<Jobs | null>;
  delete(id: string, workspace: string): Promise<void>;
}
