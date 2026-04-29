import { CreateAppointmentsDto, UpdateAppointmentsDto } from "../dto";
import { Appointments } from "../models";

export interface AppointmentsRepository {
  create(appointmentsDto: CreateAppointmentsDto, workspace: string, createdBy: string): Promise<Appointments>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Appointments[], total: number }>;
  findById(id: string, workspace: string | null): Promise<Appointments | null>;
  update(id: string, appointmentsDto: UpdateAppointmentsDto, workspace: string): Promise<Appointments | null>;
  delete(id: string, workspace: string): Promise<void>;
}
