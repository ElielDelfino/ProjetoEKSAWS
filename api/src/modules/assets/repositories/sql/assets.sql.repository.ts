import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { AssetsEntity } from "./assets.entity";
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";
// import { FinancesEntity } from "../../../finances/repositories/sql/finances.entity";
import { CreateAssetsDto, UpdateAssetsDto } from "../../dto";
import { Assets } from "../../models";
import { AssetsRepository } from "../assets.repository.interface";

@Injectable()
export class AssetsSQLRepository implements AssetsRepository {
  constructor(
    @InjectRepository(AssetsEntity)
    private assetsRepository: Repository<AssetsEntity>
  ) {}

  async create(assetsDto: CreateAssetsDto, workspace: string, createdBy: string): Promise<Assets> {
    const assetsData = {
      ...assetsDto,
      workspace,
      createdBy: assetsDto.createdBy || createdBy,
    };
    
    const savedAssets = await this.assetsRepository.save(assetsData as unknown as AssetsEntity);
    return this.findById(savedAssets.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Assets[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.assetsRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.assetsRepository.metadata;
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
    
    const assetss = await this.assetsRepository.find(findOptions);

    const data = await Promise.all(
      assetss.map(async (assets) => {
        const base = this.transformEntityToResponse(assets);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Assets> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const assets = await this.assetsRepository.findOne({ 
      where: whereCondition
    });
    if (!assets) return null;
    return this.transformEntityToResponse(assets);
  }

  async update(id: string, assetsDto: UpdateAssetsDto, workspace: string): Promise<Assets> {
    const assets = await this.assetsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!assets) {
      throw new Error(`Assets with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...assetsDto };

    await this.assetsRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const assets = await this.assetsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!assets) {
      throw new Error(`Assets with id ${id} not found in workspace ${workspace}`);
    }

    await this.assetsRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(assets: AssetsEntity): Assets {
    const responseData = {
      ...assets,
      _id: assets.id.toString(),
      createdAt: assets.createdAt instanceof Date 
        ? assets.createdAt.toISOString() 
        : assets.createdAt,
      updatedAt: assets.updatedAt instanceof Date 
        ? assets.updatedAt.toISOString() 
        : assets.updatedAt,
    };

    return new Assets(responseData);
  }

  private async appendRelations(entity: Assets): Promise<Assets> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const manager = this.assetsRepository.manager;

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
    if (entityData['financeId']) {
      try {
        const repository = manager.getRepository(FinancesEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['financeId'] },
        });
        if (relatedEntity) {
          entityData['finance'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação financeId:`, error);
      }
    }
*/
    return new Assets(entityData);
  }

}
