import { CreateCompaniesDto, UpdateCompaniesDto } from "../dto";
import { Companies } from "../models";

export interface CompaniesRepository {
  create(companiesDto: CreateCompaniesDto, workspace: string, createdBy: string): Promise<Companies>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Companies[], total: number }>;
  findById(id: string, workspace: string | null): Promise<Companies | null>;
  update(id: string, companiesDto: UpdateCompaniesDto, workspace: string): Promise<Companies | null>;
  delete(id: string, workspace: string): Promise<void>;
}
