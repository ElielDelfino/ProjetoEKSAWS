import { CreateFinancialCategoriesDto, UpdateFinancialCategoriesDto } from "../dto";
import { FinancialCategories } from "../models";

export interface FinancialCategoriesRepository {
  create(financialCategoriesDto: CreateFinancialCategoriesDto, workspace: string, createdBy: string): Promise<FinancialCategories>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: FinancialCategories[], total: number }>;
  findById(id: string, workspace: string | null): Promise<FinancialCategories | null>;
  update(id: string, financialCategoriesDto: UpdateFinancialCategoriesDto, workspace: string): Promise<FinancialCategories | null>;
  delete(id: string, workspace: string): Promise<void>;
}
