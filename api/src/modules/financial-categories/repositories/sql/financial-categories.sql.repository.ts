import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { FinancialCategoriesEntity } from "./financial-categories.entity";
// import { FinancialCategoriesEntity } from "../../../financial-categories/repositories/sql/financial-categories.entity";
import { CreateFinancialCategoriesDto, UpdateFinancialCategoriesDto } from "../../dto";
import { FinancialCategories } from "../../models";
import { FinancialCategoriesRepository } from "../financial-categories.repository.interface";

@Injectable()
export class FinancialCategoriesSQLRepository implements FinancialCategoriesRepository {
  constructor(
    @InjectRepository(FinancialCategoriesEntity)
    private financialCategoriesRepository: Repository<FinancialCategoriesEntity>
  ) {}

  async create(financialCategoriesDto: CreateFinancialCategoriesDto, workspace: string, createdBy: string): Promise<FinancialCategories> {
    const financialCategoriesData = {
      ...financialCategoriesDto,
      workspace,
      createdBy: financialCategoriesDto.createdBy || createdBy,
    };
    
    const savedFinancialCategories = await this.financialCategoriesRepository.save(financialCategoriesData as unknown as FinancialCategoriesEntity);
    return this.findById(savedFinancialCategories.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: FinancialCategories[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.financialCategoriesRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.financialCategoriesRepository.metadata;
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
    
    const financialCategoriess = await this.financialCategoriesRepository.find(findOptions);

    const data = await Promise.all(
      financialCategoriess.map(async (financialCategories) => {
        const base = this.transformEntityToResponse(financialCategories);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<FinancialCategories> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const financialCategories = await this.financialCategoriesRepository.findOne({ 
      where: whereCondition
    });
    if (!financialCategories) return null;
    return this.transformEntityToResponse(financialCategories);
  }

  async update(id: string, financialCategoriesDto: UpdateFinancialCategoriesDto, workspace: string): Promise<FinancialCategories> {
    const financialCategories = await this.financialCategoriesRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!financialCategories) {
      throw new Error(`FinancialCategories with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...financialCategoriesDto };

    await this.financialCategoriesRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const financialCategories = await this.financialCategoriesRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!financialCategories) {
      throw new Error(`FinancialCategories with id ${id} not found in workspace ${workspace}`);
    }

    await this.financialCategoriesRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(financialCategories: FinancialCategoriesEntity): FinancialCategories {
    const responseData = {
      ...financialCategories,
      _id: financialCategories.id.toString(),
      createdAt: financialCategories.createdAt instanceof Date 
        ? financialCategories.createdAt.toISOString() 
        : financialCategories.createdAt,
      updatedAt: financialCategories.updatedAt instanceof Date 
        ? financialCategories.updatedAt.toISOString() 
        : financialCategories.updatedAt,
    };

    return new FinancialCategories(responseData);
  }

  private async appendRelations(entity: FinancialCategories): Promise<FinancialCategories> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const manager = this.financialCategoriesRepository.manager;

  /*
    if (entityData['parentCategoryId']) {
      try {
        const repository = manager.getRepository(FinancialCategoriesEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['parentCategoryId'] },
        });
        if (relatedEntity) {
          entityData['parentCategory'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação parentCategoryId:`, error);
      }
    }
*/
    return new FinancialCategories(entityData);
  }

}
