import { CreateProjectStepsDto, UpdateProjectStepsDto } from "../dto";
import { ProjectSteps } from "../models";

export interface ProjectStepsRepository {
  create(projectStepsDto: CreateProjectStepsDto, workspace: string, createdBy: string): Promise<ProjectSteps>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: ProjectSteps[], total: number }>;
  findById(id: string, workspace: string | null): Promise<ProjectSteps | null>;
  update(id: string, projectStepsDto: UpdateProjectStepsDto, workspace: string): Promise<ProjectSteps | null>;
  delete(id: string, workspace: string): Promise<void>;
}
