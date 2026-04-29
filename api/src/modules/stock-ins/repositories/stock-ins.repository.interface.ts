import { CreateStockInsDto, UpdateStockInsDto } from "../dto";
import { StockIns } from "../models";

export interface StockInsRepository {
  create(stockInsDto: CreateStockInsDto, workspace: string, createdBy: string): Promise<StockIns>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: StockIns[], total: number }>;
  findById(id: string, workspace: string | null): Promise<StockIns | null>;
  update(id: string, stockInsDto: UpdateStockInsDto, workspace: string): Promise<StockIns | null>;
  delete(id: string, workspace: string): Promise<void>;
}
