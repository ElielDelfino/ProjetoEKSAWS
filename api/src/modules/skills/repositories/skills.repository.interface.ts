import { CreateSkillsDto, UpdateSkillsDto } from "../dto";
import { Skills } from "../models";

export interface SkillsRepository {
  create(skillsDto: CreateSkillsDto, workspace: string, createdBy: string): Promise<Skills>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Skills[], total: number }>;
  findById(id: string, workspace: string | null): Promise<Skills | null>;
  update(id: string, skillsDto: UpdateSkillsDto, workspace: string): Promise<Skills | null>;
  delete(id: string, workspace: string): Promise<void>;
}
