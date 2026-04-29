import { CreateFinancesDto, UpdateFinancesDto } from "../dto";
import { Finances } from "../models";

export interface FinancesRepository {
  create(financesDto: CreateFinancesDto, workspace: string, createdBy: string): Promise<Finances>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Finances[], total: number }>;
  findById(id: string, workspace: string | null): Promise<Finances | null>;
  update(id: string, financesDto: UpdateFinancesDto, workspace: string): Promise<Finances | null>;
  delete(id: string, workspace: string): Promise<void>;
}
