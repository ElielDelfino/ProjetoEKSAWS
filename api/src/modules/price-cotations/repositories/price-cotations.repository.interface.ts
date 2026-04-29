import { CreatePriceCotationsDto, UpdatePriceCotationsDto } from "../dto";
import { PriceCotations } from "../models";

export interface PriceCotationsRepository {
  create(priceCotationsDto: CreatePriceCotationsDto, workspace: string, createdBy: string): Promise<PriceCotations>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: PriceCotations[], total: number }>;
  findById(id: string, workspace: string | null): Promise<PriceCotations | null>;
  update(id: string, priceCotationsDto: UpdatePriceCotationsDto, workspace: string): Promise<PriceCotations | null>;
  delete(id: string, workspace: string): Promise<void>;
}
