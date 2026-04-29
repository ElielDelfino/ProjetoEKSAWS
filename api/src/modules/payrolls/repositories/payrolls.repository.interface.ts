import { CreatePayrollsDto, UpdatePayrollsDto } from "../dto";
import { Payrolls } from "../models";

export interface PayrollsRepository {
  create(payrollsDto: CreatePayrollsDto, workspace: string, createdBy: string): Promise<Payrolls>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Payrolls[], total: number }>;
  findById(id: string, workspace: string | null): Promise<Payrolls | null>;
  update(id: string, payrollsDto: UpdatePayrollsDto, workspace: string): Promise<Payrolls | null>;
  delete(id: string, workspace: string): Promise<void>;
}
