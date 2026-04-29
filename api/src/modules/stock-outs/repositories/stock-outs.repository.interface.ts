import { CreateStockOutsDto, UpdateStockOutsDto } from "../dto";
import { StockOuts } from "../models";

export interface StockOutsRepository {
  create(stockOutsDto: CreateStockOutsDto, workspace: string, createdBy: string): Promise<StockOuts>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: StockOuts[], total: number }>;
  findById(id: string, workspace: string | null): Promise<StockOuts | null>;
  update(id: string, stockOutsDto: UpdateStockOutsDto, workspace: string): Promise<StockOuts | null>;
  delete(id: string, workspace: string): Promise<void>;
}
