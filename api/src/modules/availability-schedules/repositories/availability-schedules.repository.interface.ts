import { CreateAvailabilitySchedulesDto, UpdateAvailabilitySchedulesDto } from "../dto";
import { AvailabilitySchedules } from "../models";

export interface AvailabilitySchedulesRepository {
  create(availabilitySchedulesDto: CreateAvailabilitySchedulesDto, workspace: string, createdBy: string): Promise<AvailabilitySchedules>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: AvailabilitySchedules[], total: number }>;
  findById(id: string, workspace: string | null): Promise<AvailabilitySchedules | null>;
  update(id: string, availabilitySchedulesDto: UpdateAvailabilitySchedulesDto, workspace: string): Promise<AvailabilitySchedules | null>;
  delete(id: string, workspace: string): Promise<void>;
}
