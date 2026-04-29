import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ProductRentalsEntity } from "./product-rentals.entity";
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";
// import { CompaniesEntity } from "../../../companies/repositories/sql/companies.entity";
// import { ProfilesEntity } from "../../../profiles/repositories/sql/profiles.entity";
// import { StockInsEntity } from "../../../stock-ins/repositories/sql/stock-ins.entity";
// import { ProductRentalSettingsEntity } from "../../../product-rental-settings/repositories/sql/product-rental-settings.entity";
import { CreateProductRentalsDto, UpdateProductRentalsDto } from "../../dto";
import { ProductRentals } from "../../models";
import { ProductRentalsRepository } from "../product-rentals.repository.interface";

@Injectable()
export class ProductRentalsSQLRepository implements ProductRentalsRepository {
  constructor(
    @InjectRepository(ProductRentalsEntity)
    private productRentalsRepository: Repository<ProductRentalsEntity>
  ) {}

  async create(productRentalsDto: CreateProductRentalsDto, workspace: string, createdBy: string): Promise<ProductRentals> {
    const productRentalsData = {
      ...productRentalsDto,
      workspace,
      createdBy: productRentalsDto.createdBy || createdBy,
    };
    
    const savedProductRentals = await this.productRentalsRepository.save(productRentalsData as unknown as ProductRentalsEntity);
    return this.findById(savedProductRentals.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: ProductRentals[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.productRentalsRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.productRentalsRepository.metadata;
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
    
    const productRentalss = await this.productRentalsRepository.find(findOptions);

    const data = await Promise.all(
      productRentalss.map(async (productRentals) => {
        const base = this.transformEntityToResponse(productRentals);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<ProductRentals> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const productRentals = await this.productRentalsRepository.findOne({ 
      where: whereCondition
    });
    if (!productRentals) return null;
    return this.transformEntityToResponse(productRentals);
  }

  async update(id: string, productRentalsDto: UpdateProductRentalsDto, workspace: string): Promise<ProductRentals> {
    const productRentals = await this.productRentalsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!productRentals) {
      throw new Error(`ProductRentals with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...productRentalsDto };

    await this.productRentalsRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const productRentals = await this.productRentalsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!productRentals) {
      throw new Error(`ProductRentals with id ${id} not found in workspace ${workspace}`);
    }

    await this.productRentalsRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(productRentals: ProductRentalsEntity): ProductRentals {
    const responseData: any = {
      ...productRentals,
      _id: productRentals.id.toString(),
      createdAt: productRentals.createdAt instanceof Date 
        ? productRentals.createdAt.toISOString() 
        : productRentals.createdAt,
      updatedAt: productRentals.updatedAt instanceof Date 
        ? productRentals.updatedAt.toISOString() 
        : productRentals.updatedAt,
    };

    return new ProductRentals(responseData);
  }

  private async appendRelations(entity: ProductRentals): Promise<ProductRentals> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const manager = this.productRentalsRepository.manager;

  /*
    if (entityData['customerPersonId']) {
      try {
        const repository = manager.getRepository(PeopleEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['customerPersonId'] },
        });
        if (relatedEntity) {
          entityData['customerPerson'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação customerPersonId:`, error);
      }
    }
*/
  /*
    if (entityData['customerCompanyId']) {
      try {
        const repository = manager.getRepository(CompaniesEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['customerCompanyId'] },
        });
        if (relatedEntity) {
          entityData['customerCompany'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação customerCompanyId:`, error);
      }
    }
*/
  /*
    if (entityData['responsibleId']) {
      try {
        const repository = manager.getRepository(ProfilesEntity);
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
    if (Array.isArray(entityData['productsWithSerialNumber'])) {
      entityData['productsWithSerialNumber'] = await Promise.all(
        (entityData['productsWithSerialNumber'] as any[]).map(async (item: any) => {
          const itemData: any = { ...item };
/*
          if (itemData['productWithSerialNumberId']) {
            try {
              const repository = manager.getRepository(StockInsEntity);
              const relatedEntity = await repository.findOne({
                where: { _id: itemData['productWithSerialNumberId'] },
              });
              if (relatedEntity) {
                itemData['productWithSerialNumber'] = relatedEntity;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação productsWithSerialNumber.productWithSerialNumberId:`, error);
            }
          }
*/
          return itemData;
        })
      );
    }

    if (Array.isArray(entityData['products'])) {
      entityData['products'] = await Promise.all(
        (entityData['products'] as any[]).map(async (item: any) => {
          const itemData: any = { ...item };
/*
          if (itemData['productId']) {
            try {
              const repository = manager.getRepository(ProductRentalSettingsEntity);
              const relatedEntity = await repository.findOne({
                where: { _id: itemData['productId'] },
              });
              if (relatedEntity) {
                itemData['product'] = relatedEntity;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação products.productId:`, error);
            }
          }
*/
          return itemData;
        })
      );
    }

    return new ProductRentals(entityData);
  }

}
