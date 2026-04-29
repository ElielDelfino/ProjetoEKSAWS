import { CreateCrmCompaniesDto, UpdateCrmCompaniesDto } from "../dto";
import { CrmCompanies } from "../models";

export interface CrmCompaniesRepository {
  create(crmCompaniesDto: CreateCrmCompaniesDto, workspace: string, createdBy: string): Promise<CrmCompanies>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: CrmCompanies[], total: number }>;
  findById(id: string, workspace: string | null): Promise<CrmCompanies | null>;
  update(id: string, crmCompaniesDto: UpdateCrmCompaniesDto, workspace: string): Promise<CrmCompanies | null>;
  delete(id: string, workspace: string): Promise<void>;
}
