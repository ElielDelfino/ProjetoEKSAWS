import { CreateServicesDto, UpdateServicesDto } from "../dto";
import { Services } from "../models";

export interface ServicesRepository {
  create(servicesDto: CreateServicesDto, workspace: string, createdBy: string): Promise<Services>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Services[], total: number }>;
  findById(id: string, workspace: string | null): Promise<Services | null>;
  update(id: string, servicesDto: UpdateServicesDto, workspace: string): Promise<Services | null>;
  delete(id: string, workspace: string): Promise<void>;
}
