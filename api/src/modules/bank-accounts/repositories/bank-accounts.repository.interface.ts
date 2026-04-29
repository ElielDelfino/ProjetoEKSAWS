import { CreateBankAccountsDto, UpdateBankAccountsDto } from "../dto";
import { BankAccounts } from "../models";

export interface BankAccountsRepository {
  create(bankAccountsDto: CreateBankAccountsDto, workspace: string, createdBy: string): Promise<BankAccounts>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: BankAccounts[], total: number }>;
  findById(id: string, workspace: string | null): Promise<BankAccounts | null>;
  update(id: string, bankAccountsDto: UpdateBankAccountsDto, workspace: string): Promise<BankAccounts | null>;
  delete(id: string, workspace: string): Promise<void>;
}
