import { CreateAppointmentByAisDto, UpdateAppointmentByAisDto } from "../dto";
import { AppointmentByAis } from "../models";

export interface AppointmentByAisRepository {
  create(appointmentByAisDto: CreateAppointmentByAisDto, workspace: string, createdBy: string): Promise<AppointmentByAis>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: AppointmentByAis[], total: number }>;
  findById(id: string, workspace: string | null): Promise<AppointmentByAis | null>;
  update(id: string, appointmentByAisDto: UpdateAppointmentByAisDto, workspace: string): Promise<AppointmentByAis | null>;
  delete(id: string, workspace: string): Promise<void>;
}
