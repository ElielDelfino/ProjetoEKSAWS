import { CreateHumanResourcesDto, UpdateHumanResourcesDto } from "../dto";
import { HumanResources } from "../models";

export interface HumanResourcesRepository {
  create(humanResourcesDto: CreateHumanResourcesDto, workspace: string, createdBy: string): Promise<HumanResources>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: HumanResources[], total: number }>;
  findById(id: string, workspace: string | null): Promise<HumanResources | null>;
  update(id: string, humanResourcesDto: UpdateHumanResourcesDto, workspace: string): Promise<HumanResources | null>;
  delete(id: string, workspace: string): Promise<void>;
}
