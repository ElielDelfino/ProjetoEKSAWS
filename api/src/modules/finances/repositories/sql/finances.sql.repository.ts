import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { FinancesEntity } from "./finances.entity";
// import { PayableReceivableAccountsEntity } from "../../../payable-receivable-accounts/repositories/sql/payable-receivable-accounts.entity";
// import { BankAccountsEntity } from "../../../bank-accounts/repositories/sql/bank-accounts.entity";
import { CreateFinancesDto, UpdateFinancesDto } from "../../dto";
import { Finances } from "../../models";
import { FinancesRepository } from "../finances.repository.interface";

@Injectable()
export class FinancesSQLRepository implements FinancesRepository {
  constructor(
    @InjectRepository(FinancesEntity)
    private financesRepository: Repository<FinancesEntity>
  ) {}

  async create(financesDto: CreateFinancesDto, workspace: string, createdBy: string): Promise<Finances> {
    const financesData = {
      ...financesDto,
      workspace,
      createdBy: financesDto.createdBy || createdBy,
    };
    
    const savedFinances = await this.financesRepository.save(financesData as unknown as FinancesEntity);
    return this.findById(savedFinances.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Finances[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.financesRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.financesRepository.metadata;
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
    
    const financess = await this.financesRepository.find(findOptions);

    const data = await Promise.all(
      financess.map(async (finances) => {
        const base = this.transformEntityToResponse(finances);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Finances> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const finances = await this.financesRepository.findOne({ 
      where: whereCondition
    });
    if (!finances) return null;
    return this.transformEntityToResponse(finances);
  }

  async update(id: string, financesDto: UpdateFinancesDto, workspace: string): Promise<Finances> {
    const finances = await this.financesRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!finances) {
      throw new Error(`Finances with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...financesDto };

    await this.financesRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const finances = await this.financesRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!finances) {
      throw new Error(`Finances with id ${id} not found in workspace ${workspace}`);
    }

    await this.financesRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(finances: FinancesEntity): Finances {
    const responseData = {
      ...finances,
      _id: finances.id.toString(),
      createdAt: finances.createdAt instanceof Date 
        ? finances.createdAt.toISOString() 
        : finances.createdAt,
      updatedAt: finances.updatedAt instanceof Date 
        ? finances.updatedAt.toISOString() 
        : finances.updatedAt,
    };

    return new Finances(responseData);
  }

  private async appendRelations(entity: Finances): Promise<Finances> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const manager = this.financesRepository.manager;

  /*
    if (entityData['payableReceivableAccountId']) {
      try {
        const repository = manager.getRepository(PayableReceivableAccountsEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['payableReceivableAccountId'] },
        });
        if (relatedEntity) {
          entityData['payableReceivableAccount'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação payableReceivableAccountId:`, error);
      }
    }
*/
  /*
    if (entityData['bankAccountId']) {
      try {
        const repository = manager.getRepository(BankAccountsEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['bankAccountId'] },
        });
        if (relatedEntity) {
          entityData['bankAccount'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação bankAccountId:`, error);
      }
    }
*/
    return new Finances(entityData);
  }

}
