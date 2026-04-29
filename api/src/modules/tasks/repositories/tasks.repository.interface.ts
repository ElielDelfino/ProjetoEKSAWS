import { CreateTasksDto, UpdateTasksDto } from "../dto";
import { Tasks } from "../models";

export interface TasksRepository {
  create(tasksDto: CreateTasksDto, workspace: string, createdBy: string): Promise<Tasks>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Tasks[], total: number }>;
  findById(id: string, workspace: string | null): Promise<Tasks | null>;
  update(id: string, tasksDto: UpdateTasksDto, workspace: string): Promise<Tasks | null>;
  delete(id: string, workspace: string): Promise<void>;
}
