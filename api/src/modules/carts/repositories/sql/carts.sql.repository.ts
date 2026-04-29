import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CartsEntity } from "./carts.entity";
// import { CustomersEntity } from "../../../customers/repositories/sql/customers.entity";
// import { ProductsEntity } from "../../../products/repositories/sql/products.entity";
import { CreateCartsDto, UpdateCartsDto } from "../../dto";
import { Carts } from "../../models";
import { CartsRepository } from "../carts.repository.interface";

@Injectable()
export class CartsSQLRepository implements CartsRepository {
  constructor(
    @InjectRepository(CartsEntity)
    private cartsRepository: Repository<CartsEntity>
  ) {}

  async create(cartsDto: CreateCartsDto, workspace: string, createdBy: string): Promise<Carts> {
    const cartsData = {
      ...cartsDto,
      workspace,
      createdBy: cartsDto.createdBy || createdBy,
    };
    
    const savedCarts = await this.cartsRepository.save(cartsData as unknown as CartsEntity);
    return this.findById(savedCarts.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Carts[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.cartsRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.cartsRepository.metadata;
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
    
    const cartss = await this.cartsRepository.find(findOptions);

    const data = await Promise.all(
      cartss.map(async (carts) => {
        const base = this.transformEntityToResponse(carts);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Carts> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const carts = await this.cartsRepository.findOne({ 
      where: whereCondition
    });
    if (!carts) return null;
    return this.transformEntityToResponse(carts);
  }

  async update(id: string, cartsDto: UpdateCartsDto, workspace: string): Promise<Carts> {
    const carts = await this.cartsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!carts) {
      throw new Error(`Carts with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...cartsDto };

    await this.cartsRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const carts = await this.cartsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!carts) {
      throw new Error(`Carts with id ${id} not found in workspace ${workspace}`);
    }

    await this.cartsRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(carts: CartsEntity): Carts {
    const responseData: any = {
      ...carts,
      _id: carts.id.toString(),
      createdAt: carts.createdAt instanceof Date 
        ? carts.createdAt.toISOString() 
        : carts.createdAt,
      updatedAt: carts.updatedAt instanceof Date 
        ? carts.updatedAt.toISOString() 
        : carts.updatedAt,
    };

    return new Carts(responseData);
  }

  private async appendRelations(entity: Carts): Promise<Carts> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const manager = this.cartsRepository.manager;

  /*
    if (entityData['customerId']) {
      try {
        const repository = manager.getRepository(CustomersEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['customerId'] },
        });
        if (relatedEntity) {
          entityData['customer'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação customerId:`, error);
      }
    }
*/
    if (Array.isArray(entityData['cartsProducts'])) {
      entityData['cartsProducts'] = await Promise.all(
        (entityData['cartsProducts'] as any[]).map(async (item: any) => {
          const itemData: any = { ...item };
/*
          if (itemData['productId']) {
            try {
              const repository = manager.getRepository(ProductsEntity);
              const relatedEntity = await repository.findOne({
                where: { _id: itemData['productId'] },
              });
              if (relatedEntity) {
                itemData['product'] = relatedEntity;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação cartsProducts.productId:`, error);
            }
          }
*/
          return itemData;
        })
      );
    }

    return new Carts(entityData);
  }

}
