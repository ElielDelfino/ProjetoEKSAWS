import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, In } from "typeorm";
import { PriceCotationsEntity } from "./price-cotations.entity";
// import { SuppliersEntity } from "../../../suppliers/repositories/sql/suppliers.entity";
// import { ProductsEntity } from "../../../products/repositories/sql/products.entity";
import { CreatePriceCotationsDto, UpdatePriceCotationsDto } from "../../dto";
import { PriceCotations } from "../../models";
import { PriceCotationsRepository } from "../price-cotations.repository.interface";

@Injectable()
export class PriceCotationsSQLRepository implements PriceCotationsRepository {
  constructor(
    @InjectRepository(PriceCotationsEntity)
    private priceCotationsRepository: Repository<PriceCotationsEntity>
  ) {}

  async create(priceCotationsDto: CreatePriceCotationsDto, workspace: string, createdBy: string): Promise<PriceCotations> {
    const priceCotationsData = {
      ...priceCotationsDto,
      workspace,
      createdBy: priceCotationsDto.createdBy || createdBy,
    };
    
    const savedPriceCotations = await this.priceCotationsRepository.save(priceCotationsData as unknown as PriceCotationsEntity);
    return this.findById(savedPriceCotations.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: PriceCotations[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.priceCotationsRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.priceCotationsRepository.metadata;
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
    
    const priceCotationss = await this.priceCotationsRepository.find(findOptions);

    const data = await Promise.all(
      priceCotationss.map(async (priceCotations) => {
        const base = this.transformEntityToResponse(priceCotations);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<PriceCotations> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const priceCotations = await this.priceCotationsRepository.findOne({ 
      where: whereCondition
    });
    if (!priceCotations) return null;
    return this.transformEntityToResponse(priceCotations);
  }

  async update(id: string, priceCotationsDto: UpdatePriceCotationsDto, workspace: string): Promise<PriceCotations> {
    const priceCotations = await this.priceCotationsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!priceCotations) {
      throw new Error(`PriceCotations with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...priceCotationsDto };

    await this.priceCotationsRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const priceCotations = await this.priceCotationsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!priceCotations) {
      throw new Error(`PriceCotations with id ${id} not found in workspace ${workspace}`);
    }

    await this.priceCotationsRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(priceCotations: PriceCotationsEntity): PriceCotations {
    const responseData: any = {
      ...priceCotations,
      _id: priceCotations.id.toString(),
      createdAt: priceCotations.createdAt instanceof Date 
        ? priceCotations.createdAt.toISOString() 
        : priceCotations.createdAt,
      updatedAt: priceCotations.updatedAt instanceof Date 
        ? priceCotations.updatedAt.toISOString() 
        : priceCotations.updatedAt,
    };

    return new PriceCotations(responseData);
  }

  private async appendRelations(entity: PriceCotations): Promise<PriceCotations> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const manager = this.priceCotationsRepository.manager;

  /*
    if (entityData['supplierId']) {
      try {
        const repository = manager.getRepository(SuppliersEntity);
        const ids = this.normalizeToArray(entityData['supplierId']);
        if (ids.length > 0) {
          const relatedEntities = await repository.find({
            where: { _id: In(ids) },
          });
          entityData['supplier'] = relatedEntities;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação supplierId:`, error);
      }
    }
*/
    if (Array.isArray(entityData['priceCotationsProductCotations'])) {
      entityData['priceCotationsProductCotations'] = await Promise.all(
        (entityData['priceCotationsProductCotations'] as any[]).map(async (item: any) => {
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
              console.warn(`⚠️ Falha ao carregar relação priceCotationsProductCotations.productId:`, error);
            }
          }
*/
          return itemData;
        })
      );
    }

    return new PriceCotations(entityData);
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
