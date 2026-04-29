import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, In } from "typeorm";
import { ProductsEntity } from "./products.entity";
// import { NcmSectionsEntity } from "../../../ncm-sections/repositories/sql/ncm-sections.entity";
// import { NcmPositionsEntity } from "../../../ncm-positions/repositories/sql/ncm-positions.entity";
// import { NcmSubpositionsEntity } from "../../../ncm-subpositions/repositories/sql/ncm-subpositions.entity";
// import { NcmItemsEntity } from "../../../ncm-items/repositories/sql/ncm-items.entity";
// import { NcmSubitemsEntity } from "../../../ncm-subitems/repositories/sql/ncm-subitems.entity";
// import { CompaniesEntity } from "../../../companies/repositories/sql/companies.entity";
// import { TagsEntity } from "../../../tags/repositories/sql/tags.entity";
// import { ProductsEntity } from "../../../products/repositories/sql/products.entity";
import { CreateProductsDto, UpdateProductsDto } from "../../dto";
import { Products } from "../../models";
import { ProductsRepository } from "../products.repository.interface";

@Injectable()
export class ProductsSQLRepository implements ProductsRepository {
  constructor(
    @InjectRepository(ProductsEntity)
    private productsRepository: Repository<ProductsEntity>
  ) {}

  async create(productsDto: CreateProductsDto, workspace: string, createdBy: string): Promise<Products> {
    const productsData = {
      ...productsDto,
      workspace,
      createdBy: productsDto.createdBy || createdBy,
    };
    
    const savedProducts = await this.productsRepository.save(productsData as unknown as ProductsEntity);
    return this.findById(savedProducts.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Products[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.productsRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.productsRepository.metadata;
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
    
    const productss = await this.productsRepository.find(findOptions);

    const data = await Promise.all(
      productss.map(async (products) => {
        const base = this.transformEntityToResponse(products);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Products> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const products = await this.productsRepository.findOne({ 
      where: whereCondition
    });
    if (!products) return null;
    return this.transformEntityToResponse(products);
  }

  async update(id: string, productsDto: UpdateProductsDto, workspace: string): Promise<Products> {
    const products = await this.productsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!products) {
      throw new Error(`Products with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...productsDto };

    await this.productsRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const products = await this.productsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!products) {
      throw new Error(`Products with id ${id} not found in workspace ${workspace}`);
    }

    await this.productsRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(products: ProductsEntity): Products {
    const responseData: any = {
      ...products,
      _id: products.id.toString(),
      createdAt: products.createdAt instanceof Date 
        ? products.createdAt.toISOString() 
        : products.createdAt,
      updatedAt: products.updatedAt instanceof Date 
        ? products.updatedAt.toISOString() 
        : products.updatedAt,
    };

    return new Products(responseData);
  }

  private async appendRelations(entity: Products): Promise<Products> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const manager = this.productsRepository.manager;

  /*
    if (entityData['ncmSectionId']) {
      try {
        const repository = manager.getRepository(NcmSectionsEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['ncmSectionId'] },
        });
        if (relatedEntity) {
          entityData['ncmSection'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação ncmSectionId:`, error);
      }
    }
*/
  /*
    if (entityData['ncmPositionId']) {
      try {
        const repository = manager.getRepository(NcmPositionsEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['ncmPositionId'] },
        });
        if (relatedEntity) {
          entityData['ncmPosition'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação ncmPositionId:`, error);
      }
    }
*/
  /*
    if (entityData['ncmSubPositionId']) {
      try {
        const repository = manager.getRepository(NcmSubpositionsEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['ncmSubPositionId'] },
        });
        if (relatedEntity) {
          entityData['ncmSubPosition'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação ncmSubPositionId:`, error);
      }
    }
*/
  /*
    if (entityData['ncmItemId']) {
      try {
        const repository = manager.getRepository(NcmItemsEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['ncmItemId'] },
        });
        if (relatedEntity) {
          entityData['ncmItem'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação ncmItemId:`, error);
      }
    }
*/
  /*
    if (entityData['ncmSubItemId']) {
      try {
        const repository = manager.getRepository(NcmSubitemsEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['ncmSubItemId'] },
        });
        if (relatedEntity) {
          entityData['ncmSubItem'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação ncmSubItemId:`, error);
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
  /*
    if (entityData['productsTags']) {
      try {
        const repository = manager.getRepository(TagsEntity);
        const ids = this.normalizeToArray(entityData['productsTags']);
        if (ids.length > 0) {
          const relatedEntities = await repository.find({
            where: { _id: In(ids) },
          });
          entityData['productsTagsData'] = relatedEntities;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação productsTags:`, error);
      }
    }
*/
    if (Array.isArray(entityData['productsInputs'])) {
      entityData['productsInputs'] = await Promise.all(
        (entityData['productsInputs'] as any[]).map(async (item: any) => {
          const itemData: any = { ...item };
/*
          if (itemData['productInputId']) {
            try {
              const repository = manager.getRepository(ProductsEntity);
              const relatedEntity = await repository.findOne({
                where: { _id: itemData['productInputId'] },
              });
              if (relatedEntity) {
                itemData['productInput'] = relatedEntity;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação productsInputs.productInputId:`, error);
            }
          }
*/
          return itemData;
        })
      );
    }

    return new Products(entityData);
  }

  private normalizeToArray(value: any): string[] {
    if (!value) {
      return [];
    }

    if (Array.isArray(value)) {
      return value.filter(Boolean);
    }

    if (typeof value === "string") {
      try {
        const parsed = JSON.parse(value);
        if (Array.isArray(parsed)) {
          return parsed.filter(Boolean);
        }
      } catch {
        return value
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);
      }
      return value ? [value] : [];
    }

    return [value].filter(Boolean);
  }
}
