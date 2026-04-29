import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, In } from "typeorm";
import { HumanResourcesEntity } from "./human-resources.entity";
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";
// import { JobsEntity } from "../../../jobs/repositories/sql/jobs.entity";
// import { JobsPositionsEntity } from "../../../jobs-positions/repositories/sql/jobs-positions.entity";
// import { SkillsEntity } from "../../../skills/repositories/sql/skills.entity";
import { CreateHumanResourcesDto, UpdateHumanResourcesDto } from "../../dto";
import { HumanResources } from "../../models";
import { HumanResourcesRepository } from "../human-resources.repository.interface";

@Injectable()
export class HumanResourcesSQLRepository implements HumanResourcesRepository {
  constructor(
    @InjectRepository(HumanResourcesEntity)
    private humanResourcesRepository: Repository<HumanResourcesEntity>
  ) {}

  async create(humanResourcesDto: CreateHumanResourcesDto, workspace: string, createdBy: string): Promise<HumanResources> {
    const humanResourcesData = {
      ...humanResourcesDto,
      workspace,
      createdBy: humanResourcesDto.createdBy || createdBy,
    };
    
    const savedHumanResources = await this.humanResourcesRepository.save(humanResourcesData as unknown as HumanResourcesEntity);
    return this.findById(savedHumanResources.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: HumanResources[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.humanResourcesRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.humanResourcesRepository.metadata;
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
    
    const humanResourcess = await this.humanResourcesRepository.find(findOptions);

    const data = await Promise.all(
      humanResourcess.map(async (humanResources) => {
        const base = this.transformEntityToResponse(humanResources);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<HumanResources> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const humanResources = await this.humanResourcesRepository.findOne({ 
      where: whereCondition
    });
    if (!humanResources) return null;
    return this.transformEntityToResponse(humanResources);
  }

  async update(id: string, humanResourcesDto: UpdateHumanResourcesDto, workspace: string): Promise<HumanResources> {
    const humanResources = await this.humanResourcesRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!humanResources) {
      throw new Error(`HumanResources with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...humanResourcesDto };

    await this.humanResourcesRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const humanResources = await this.humanResourcesRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!humanResources) {
      throw new Error(`HumanResources with id ${id} not found in workspace ${workspace}`);
    }

    await this.humanResourcesRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(humanResources: HumanResourcesEntity): HumanResources {
    const responseData = {
      ...humanResources,
      _id: humanResources.id.toString(),
      createdAt: humanResources.createdAt instanceof Date 
        ? humanResources.createdAt.toISOString() 
        : humanResources.createdAt,
      updatedAt: humanResources.updatedAt instanceof Date 
        ? humanResources.updatedAt.toISOString() 
        : humanResources.updatedAt,
    };

    return new HumanResources(responseData);
  }

  private async appendRelations(entity: HumanResources): Promise<HumanResources> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const manager = this.humanResourcesRepository.manager;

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
    if (entityData['jobId']) {
      try {
        const repository = manager.getRepository(JobsEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['jobId'] },
        });
        if (relatedEntity) {
          entityData['job'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação jobId:`, error);
      }
    }
*/
  /*
    if (entityData['jobPositionId']) {
      try {
        const repository = manager.getRepository(JobsPositionsEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['jobPositionId'] },
        });
        if (relatedEntity) {
          entityData['jobPosition'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação jobPositionId:`, error);
      }
    }
*/
  /*
    if (entityData['humanResourceSkillsId']) {
      try {
        const repository = manager.getRepository(SkillsEntity);
        const ids = this.normalizeToArray(entityData['humanResourceSkillsId']);
        if (ids.length > 0) {
          const relatedEntities = await repository.find({
            where: { _id: In(ids) },
          });
          entityData['humanResourceSkills'] = relatedEntities;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação humanResourceSkillsId:`, error);
      }
    }
*/
    return new HumanResources(entityData);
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
