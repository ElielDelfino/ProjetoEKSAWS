import { CreatePayableReceivableAccountsDto, UpdatePayableReceivableAccountsDto } from "../dto";
import { PayableReceivableAccounts } from "../models";

export interface PayableReceivableAccountsRepository {
  create(payableReceivableAccountsDto: CreatePayableReceivableAccountsDto, workspace: string, createdBy: string): Promise<PayableReceivableAccounts>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: PayableReceivableAccounts[], total: number }>;
  findById(id: string, workspace: string | null): Promise<PayableReceivableAccounts | null>;
  update(id: string, payableReceivableAccountsDto: UpdatePayableReceivableAccountsDto, workspace: string): Promise<PayableReceivableAccounts | null>;
  delete(id: string, workspace: string): Promise<void>;
}
