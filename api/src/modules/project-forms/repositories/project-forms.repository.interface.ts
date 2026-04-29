import { CreateProjectFormsDto, UpdateProjectFormsDto } from "../dto";
import { ProjectForms } from "../models";

export interface ProjectFormsRepository {
  create(projectFormsDto: CreateProjectFormsDto, workspace: string, createdBy: string): Promise<ProjectForms>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: ProjectForms[], total: number }>;
  findById(id: string, workspace: string | null): Promise<ProjectForms | null>;
  update(id: string, projectFormsDto: UpdateProjectFormsDto, workspace: string): Promise<ProjectForms | null>;
  delete(id: string, workspace: string): Promise<void>;
}
