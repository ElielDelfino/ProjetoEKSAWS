import { CreateProjectsDto, UpdateProjectsDto } from "../dto";
import { Projects } from "../models";

export interface ProjectsRepository {
  create(projectsDto: CreateProjectsDto, workspace: string, createdBy: string): Promise<Projects>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Projects[], total: number }>;
  findById(id: string, workspace: string | null): Promise<Projects | null>;
  update(id: string, projectsDto: UpdateProjectsDto, workspace: string): Promise<Projects | null>;
  delete(id: string, workspace: string): Promise<void>;
}
