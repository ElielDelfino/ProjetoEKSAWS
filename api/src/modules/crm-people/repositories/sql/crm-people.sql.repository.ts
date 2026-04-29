import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CrmPeopleEntity } from "./crm-people.entity";
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";
import { CreateCrmPeopleDto, UpdateCrmPeopleDto } from "../../dto";
import { CrmPeople } from "../../models";
import { CrmPeopleRepository } from "../crm-people.repository.interface";

@Injectable()
export class CrmPeopleSQLRepository implements CrmPeopleRepository {
  constructor(
    @InjectRepository(CrmPeopleEntity)
    private crmPeopleRepository: Repository<CrmPeopleEntity>
  ) {}

  async create(crmPeopleDto: CreateCrmPeopleDto, workspace: string, createdBy: string): Promise<CrmPeople> {
    const crmPeopleData = {
      ...crmPeopleDto,
      workspace,
      createdBy: crmPeopleDto.createdBy || createdBy,
    };
    
    const savedCrmPeople = await this.crmPeopleRepository.save(crmPeopleData as unknown as CrmPeopleEntity);
    return this.findById(savedCrmPeople.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: CrmPeople[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.crmPeopleRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.crmPeopleRepository.metadata;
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
    
    const crmPeoples = await this.crmPeopleRepository.find(findOptions);

    const data = await Promise.all(
      crmPeoples.map(async (crmPeople) => {
        const base = this.transformEntityToResponse(crmPeople);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<CrmPeople> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const crmPeople = await this.crmPeopleRepository.findOne({ 
      where: whereCondition
    });
    if (!crmPeople) return null;
    return this.transformEntityToResponse(crmPeople);
  }

  async update(id: string, crmPeopleDto: UpdateCrmPeopleDto, workspace: string): Promise<CrmPeople> {
    const crmPeople = await this.crmPeopleRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!crmPeople) {
      throw new Error(`CrmPeople with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...crmPeopleDto };

    await this.crmPeopleRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const crmPeople = await this.crmPeopleRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!crmPeople) {
      throw new Error(`CrmPeople with id ${id} not found in workspace ${workspace}`);
    }

    await this.crmPeopleRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(crmPeople: CrmPeopleEntity): CrmPeople {
    const responseData = {
      ...crmPeople,
      _id: crmPeople.id.toString(),
      createdAt: crmPeople.createdAt instanceof Date 
        ? crmPeople.createdAt.toISOString() 
        : crmPeople.createdAt,
      updatedAt: crmPeople.updatedAt instanceof Date 
        ? crmPeople.updatedAt.toISOString() 
        : crmPeople.updatedAt,
    };

    return new CrmPeople(responseData);
  }

  private async appendRelations(entity: CrmPeople): Promise<CrmPeople> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const manager = this.crmPeopleRepository.manager;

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
    return new CrmPeople(entityData);
  }

}
