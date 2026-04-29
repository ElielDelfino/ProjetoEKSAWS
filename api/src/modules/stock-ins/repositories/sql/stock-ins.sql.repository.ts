import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { StockInsEntity } from "./stock-ins.entity";
// import { ProductsEntity } from "../../../products/repositories/sql/products.entity";
// import { WarehouseLocationsEntity } from "../../../warehouse-locations/repositories/sql/warehouse-locations.entity";
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";
import { CreateStockInsDto, UpdateStockInsDto } from "../../dto";
import { StockIns } from "../../models";
import { StockInsRepository } from "../stock-ins.repository.interface";

@Injectable()
export class StockInsSQLRepository implements StockInsRepository {
  constructor(
    @InjectRepository(StockInsEntity)
    private stockInsRepository: Repository<StockInsEntity>
  ) {}

  async create(stockInsDto: CreateStockInsDto, workspace: string, createdBy: string): Promise<StockIns> {
    const stockInsData = {
      ...stockInsDto,
      workspace,
      createdBy: stockInsDto.createdBy || createdBy,
    };
    
    const savedStockIns = await this.stockInsRepository.save(stockInsData as unknown as StockInsEntity);
    return this.findById(savedStockIns.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: StockIns[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.stockInsRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.stockInsRepository.metadata;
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
    
    const stockInss = await this.stockInsRepository.find(findOptions);

    const data = await Promise.all(
      stockInss.map(async (stockIns) => {
        const base = this.transformEntityToResponse(stockIns);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<StockIns> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const stockIns = await this.stockInsRepository.findOne({ 
      where: whereCondition
    });
    if (!stockIns) return null;
    return this.transformEntityToResponse(stockIns);
  }

  async update(id: string, stockInsDto: UpdateStockInsDto, workspace: string): Promise<StockIns> {
    const stockIns = await this.stockInsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!stockIns) {
      throw new Error(`StockIns with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...stockInsDto };

    await this.stockInsRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const stockIns = await this.stockInsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!stockIns) {
      throw new Error(`StockIns with id ${id} not found in workspace ${workspace}`);
    }

    await this.stockInsRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(stockIns: StockInsEntity): StockIns {
    const responseData = {
      ...stockIns,
      _id: stockIns.id.toString(),
      createdAt: stockIns.createdAt instanceof Date 
        ? stockIns.createdAt.toISOString() 
        : stockIns.createdAt,
      updatedAt: stockIns.updatedAt instanceof Date 
        ? stockIns.updatedAt.toISOString() 
        : stockIns.updatedAt,
    };

    return new StockIns(responseData);
  }

  private async appendRelations(entity: StockIns): Promise<StockIns> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const manager = this.stockInsRepository.manager;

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
    if (entityData['warehouseLocation']) {
      try {
        const repository = manager.getRepository(WarehouseLocationsEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['warehouseLocation'] },
        });
        if (relatedEntity) {
          entityData['warehouseLocationDetail'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação warehouseLocation:`, error);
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
    return new StockIns(entityData);
  }

}
