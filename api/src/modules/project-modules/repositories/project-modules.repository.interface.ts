import { CreateProjectModulesDto, UpdateProjectModulesDto } from "../dto";
import { ProjectModules } from "../models";

export interface ProjectModulesRepository {
  create(projectModulesDto: CreateProjectModulesDto, workspace: string, createdBy: string): Promise<ProjectModules>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: ProjectModules[], total: number }>;
  findById(id: string, workspace: string | null): Promise<ProjectModules | null>;
  update(id: string, projectModulesDto: UpdateProjectModulesDto, workspace: string): Promise<ProjectModules | null>;
  delete(id: string, workspace: string): Promise<void>;
}
