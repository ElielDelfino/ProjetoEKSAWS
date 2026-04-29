import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { PayableReceivableAccountsEntity } from "./payable-receivable-accounts.entity";
// import { FinancialCategoriesEntity } from "../../../financial-categories/repositories/sql/financial-categories.entity";
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";
// import { CompaniesEntity } from "../../../companies/repositories/sql/companies.entity";
import { CreatePayableReceivableAccountsDto, UpdatePayableReceivableAccountsDto } from "../../dto";
import { PayableReceivableAccounts } from "../../models";
import { PayableReceivableAccountsRepository } from "../payable-receivable-accounts.repository.interface";

@Injectable()
export class PayableReceivableAccountsSQLRepository implements PayableReceivableAccountsRepository {
  constructor(
    @InjectRepository(PayableReceivableAccountsEntity)
    private payableReceivableAccountsRepository: Repository<PayableReceivableAccountsEntity>
  ) {}

  async create(payableReceivableAccountsDto: CreatePayableReceivableAccountsDto, workspace: string, createdBy: string): Promise<PayableReceivableAccounts> {
    const payableReceivableAccountsData = {
      ...payableReceivableAccountsDto,
      workspace,
      createdBy: payableReceivableAccountsDto.createdBy || createdBy,
    };
    
    const savedPayableReceivableAccounts = await this.payableReceivableAccountsRepository.save(payableReceivableAccountsData as unknown as PayableReceivableAccountsEntity);
    return this.findById(savedPayableReceivableAccounts.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: PayableReceivableAccounts[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.payableReceivableAccountsRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.payableReceivableAccountsRepository.metadata;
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
    
    const payableReceivableAccountss = await this.payableReceivableAccountsRepository.find(findOptions);

    const data = await Promise.all(
      payableReceivableAccountss.map(async (payableReceivableAccounts) => {
        const base = this.transformEntityToResponse(payableReceivableAccounts);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<PayableReceivableAccounts> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const payableReceivableAccounts = await this.payableReceivableAccountsRepository.findOne({ 
      where: whereCondition
    });
    if (!payableReceivableAccounts) return null;
    return this.transformEntityToResponse(payableReceivableAccounts);
  }

  async update(id: string, payableReceivableAccountsDto: UpdatePayableReceivableAccountsDto, workspace: string): Promise<PayableReceivableAccounts> {
    const payableReceivableAccounts = await this.payableReceivableAccountsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!payableReceivableAccounts) {
      throw new Error(`PayableReceivableAccounts with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...payableReceivableAccountsDto };

    await this.payableReceivableAccountsRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const payableReceivableAccounts = await this.payableReceivableAccountsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!payableReceivableAccounts) {
      throw new Error(`PayableReceivableAccounts with id ${id} not found in workspace ${workspace}`);
    }

    await this.payableReceivableAccountsRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(payableReceivableAccounts: PayableReceivableAccountsEntity): PayableReceivableAccounts {
    const responseData = {
      ...payableReceivableAccounts,
      _id: payableReceivableAccounts.id.toString(),
      createdAt: payableReceivableAccounts.createdAt instanceof Date 
        ? payableReceivableAccounts.createdAt.toISOString() 
        : payableReceivableAccounts.createdAt,
      updatedAt: payableReceivableAccounts.updatedAt instanceof Date 
        ? payableReceivableAccounts.updatedAt.toISOString() 
        : payableReceivableAccounts.updatedAt,
    };

    return new PayableReceivableAccounts(responseData);
  }

  private async appendRelations(entity: PayableReceivableAccounts): Promise<PayableReceivableAccounts> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const manager = this.payableReceivableAccountsRepository.manager;

  /*
    if (entityData['financialCategoryId']) {
      try {
        const repository = manager.getRepository(FinancialCategoriesEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['financialCategoryId'] },
        });
        if (relatedEntity) {
          entityData['financialCategory'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação financialCategoryId:`, error);
      }
    }
*/
  /*
    if (entityData['personId']) {
      try {
        const repository = manager.getRepository(PeopleEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['personId'] },
        });
        if (relatedEntity) {
          entityData['person'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação personId:`, error);
      }
    }
*/
  /*
    if (entityData['companyId']) {
      try {
        const repository = manager.getRepository(CompaniesEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['companyId'] },
        });
        if (relatedEntity) {
          entityData['company'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação companyId:`, error);
      }
    }
*/
    return new PayableReceivableAccounts(entityData);
  }

}
