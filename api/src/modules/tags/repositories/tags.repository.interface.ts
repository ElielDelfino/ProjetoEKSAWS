import { CreateTagsDto, UpdateTagsDto } from "../dto";
import { Tags } from "../models";

export interface TagsRepository {
  create(tagsDto: CreateTagsDto, workspace: string, createdBy: string): Promise<Tags>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Tags[], total: number }>;
  findById(id: string, workspace: string | null): Promise<Tags | null>;
  update(id: string, tagsDto: UpdateTagsDto, workspace: string): Promise<Tags | null>;
  delete(id: string, workspace: string): Promise<void>;
}
