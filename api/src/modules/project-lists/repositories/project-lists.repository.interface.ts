import { CreateProjectListsDto, UpdateProjectListsDto } from "../dto";
import { ProjectLists } from "../models";

export interface ProjectListsRepository {
  create(projectListsDto: CreateProjectListsDto, workspace: string, createdBy: string): Promise<ProjectLists>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: ProjectLists[], total: number }>;
  findById(id: string, workspace: string | null): Promise<ProjectLists | null>;
  update(id: string, projectListsDto: UpdateProjectListsDto, workspace: string): Promise<ProjectLists | null>;
  delete(id: string, workspace: string): Promise<void>;
}
