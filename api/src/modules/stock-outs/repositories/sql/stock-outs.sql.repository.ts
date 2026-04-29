import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { StockOutsEntity } from "./stock-outs.entity";
// import { ProductsEntity } from "../../../products/repositories/sql/products.entity";
// import { StockInsEntity } from "../../../stock-ins/repositories/sql/stock-ins.entity";
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";
import { CreateStockOutsDto, UpdateStockOutsDto } from "../../dto";
import { StockOuts } from "../../models";
import { StockOutsRepository } from "../stock-outs.repository.interface";

@Injectable()
export class StockOutsSQLRepository implements StockOutsRepository {
  constructor(
    @InjectRepository(StockOutsEntity)
    private stockOutsRepository: Repository<StockOutsEntity>
  ) {}

  async create(stockOutsDto: CreateStockOutsDto, workspace: string, createdBy: string): Promise<StockOuts> {
    const stockOutsData = {
      ...stockOutsDto,
      workspace,
      createdBy: stockOutsDto.createdBy || createdBy,
    };
    
    const savedStockOuts = await this.stockOutsRepository.save(stockOutsData as unknown as StockOutsEntity);
    return this.findById(savedStockOuts.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: StockOuts[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.stockOutsRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.stockOutsRepository.metadata;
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
    
    const stockOutss = await this.stockOutsRepository.find(findOptions);

    const data = await Promise.all(
      stockOutss.map(async (stockOuts) => {
        const base = this.transformEntityToResponse(stockOuts);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<StockOuts> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const stockOuts = await this.stockOutsRepository.findOne({ 
      where: whereCondition
    });
    if (!stockOuts) return null;
    return this.transformEntityToResponse(stockOuts);
  }

  async update(id: string, stockOutsDto: UpdateStockOutsDto, workspace: string): Promise<StockOuts> {
    const stockOuts = await this.stockOutsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!stockOuts) {
      throw new Error(`StockOuts with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...stockOutsDto };

    await this.stockOutsRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const stockOuts = await this.stockOutsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!stockOuts) {
      throw new Error(`StockOuts with id ${id} not found in workspace ${workspace}`);
    }

    await this.stockOutsRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(stockOuts: StockOutsEntity): StockOuts {
    const responseData = {
      ...stockOuts,
      _id: stockOuts.id.toString(),
      createdAt: stockOuts.createdAt instanceof Date 
        ? stockOuts.createdAt.toISOString() 
        : stockOuts.createdAt,
      updatedAt: stockOuts.updatedAt instanceof Date 
        ? stockOuts.updatedAt.toISOString() 
        : stockOuts.updatedAt,
    };

    return new StockOuts(responseData);
  }

  private async appendRelations(entity: StockOuts): Promise<StockOuts> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const manager = this.stockOutsRepository.manager;

  /*
    if (entityData['productId']) {
      try {
        const repository = manager.getRepository(ProductsEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['productId'] },
        });
        if (relatedEntity) {
          entityData['product'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação productId:`, error);
      }
    }
*/
  /*
    if (entityData['serialNumberId']) {
      try {
        const repository = manager.getRepository(StockInsEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['serialNumberId'] },
        });
        if (relatedEntity) {
          entityData['serialNumber'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação serialNumberId:`, error);
      }
    }
*/
  /*
    if (entityData['responsibleId']) {
      try {
        const repository = manager.getRepository(PeopleEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['responsibleId'] },
        });
        if (relatedEntity) {
          entityData['responsible'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação responsibleId:`, error);
      }
    }
*/
    return new StockOuts(entityData);
  }

}
