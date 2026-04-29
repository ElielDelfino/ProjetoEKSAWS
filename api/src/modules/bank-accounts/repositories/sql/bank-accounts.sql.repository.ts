import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { BankAccountsEntity } from "./bank-accounts.entity";
import { CreateBankAccountsDto, UpdateBankAccountsDto } from "../../dto";
import { BankAccounts } from "../../models";
import { BankAccountsRepository } from "../bank-accounts.repository.interface";

@Injectable()
export class BankAccountsSQLRepository implements BankAccountsRepository {
  constructor(
    @InjectRepository(BankAccountsEntity)
    private bankAccountsRepository: Repository<BankAccountsEntity>
  ) {}

  async create(bankAccountsDto: CreateBankAccountsDto, workspace: string, createdBy: string): Promise<BankAccounts> {
    const bankAccountsData = {
      ...bankAccountsDto,
      workspace,
      createdBy: bankAccountsDto.createdBy || createdBy,
    };
    
    const savedBankAccounts = await this.bankAccountsRepository.save(bankAccountsData as unknown as BankAccountsEntity);
    return this.findById(savedBankAccounts.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: BankAccounts[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.bankAccountsRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.bankAccountsRepository.metadata;
      const fieldExists = metadata.columns.find(column => column.propertyName === sort.field);
      if (fieldExists) {
        orderObject = { [sort.field]: sort.direction.toUpperCase() };
      }
    }
    
    const findOptions: any = { 
      where: whereCondition,
      order: orderObject
    };
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      findOptions.skip = skip;
      findOptions.take = limit;
    }
    
    const bankAccountss = await this.bankAccountsRepository.find(findOptions);

    const data = bankAccountss.map((bankAccounts) =>
      this.transformEntityToResponse(bankAccounts)
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<BankAccounts> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const bankAccounts = await this.bankAccountsRepository.findOne({ 
      where: whereCondition
    });
    if (!bankAccounts) return null;
    return this.transformEntityToResponse(bankAccounts);
  }

  async update(id: string, bankAccountsDto: UpdateBankAccountsDto, workspace: string): Promise<BankAccounts> {
    const bankAccounts = await this.bankAccountsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!bankAccounts) {
      throw new Error(`BankAccounts with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...bankAccountsDto };

    await this.bankAccountsRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const bankAccounts = await this.bankAccountsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!bankAccounts) {
      throw new Error(`BankAccounts with id ${id} not found in workspace ${workspace}`);
    }

    await this.bankAccountsRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(bankAccounts: BankAccountsEntity): BankAccounts {
    const responseData = {
      ...bankAccounts,
      _id: bankAccounts.id.toString(),
      createdAt: bankAccounts.createdAt instanceof Date 
        ? bankAccounts.createdAt.toISOString() 
        : bankAccounts.createdAt,
      updatedAt: bankAccounts.updatedAt instanceof Date 
        ? bankAccounts.updatedAt.toISOString() 
        : bankAccounts.updatedAt,
    };

    return new BankAccounts(responseData);
  }

}
