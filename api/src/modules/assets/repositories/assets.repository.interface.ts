import { CreateAssetsDto, UpdateAssetsDto } from "../dto";
import { Assets } from "../models";

export interface AssetsRepository {
  create(assetsDto: CreateAssetsDto, workspace: string, createdBy: string): Promise<Assets>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Assets[], total: number }>;
  findById(id: string, workspace: string | null): Promise<Assets | null>;
  update(id: string, assetsDto: UpdateAssetsDto, workspace: string): Promise<Assets | null>;
  delete(id: string, workspace: string): Promise<void>;
}
