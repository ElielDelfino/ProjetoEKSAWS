import { CreateWarehouseLocationsDto, UpdateWarehouseLocationsDto } from "../dto";
import { WarehouseLocations } from "../models";

export interface WarehouseLocationsRepository {
  create(warehouseLocationsDto: CreateWarehouseLocationsDto, workspace: string, createdBy: string): Promise<WarehouseLocations>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: WarehouseLocations[], total: number }>;
  findById(id: string, workspace: string | null): Promise<WarehouseLocations | null>;
  update(id: string, warehouseLocationsDto: UpdateWarehouseLocationsDto, workspace: string): Promise<WarehouseLocations | null>;
  delete(id: string, workspace: string): Promise<void>;
}
