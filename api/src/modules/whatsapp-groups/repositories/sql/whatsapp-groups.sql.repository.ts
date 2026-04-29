import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, In } from "typeorm";
import { WhatsappGroupsEntity } from "./whatsapp-groups.entity";
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";
import { CreateWhatsappGroupsDto, UpdateWhatsappGroupsDto } from "../../dto";
import { WhatsappGroups } from "../../models";
import { WhatsappGroupsRepository } from "../whatsapp-groups.repository.interface";

@Injectable()
export class WhatsappGroupsSQLRepository implements WhatsappGroupsRepository {
  constructor(
    @InjectRepository(WhatsappGroupsEntity)
    private whatsappGroupsRepository: Repository<WhatsappGroupsEntity>
  ) {}

  async create(whatsappGroupsDto: CreateWhatsappGroupsDto, workspace: string, createdBy: string): Promise<WhatsappGroups> {
    const whatsappGroupsData = {
      ...whatsappGroupsDto,
      workspace,
      createdBy: whatsappGroupsDto.createdBy || createdBy,
    };
    
    const savedWhatsappGroups = await this.whatsappGroupsRepository.save(whatsappGroupsData as unknown as WhatsappGroupsEntity);
    return this.findById(savedWhatsappGroups.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: WhatsappGroups[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.whatsappGroupsRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.whatsappGroupsRepository.metadata;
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
    
    const whatsappGroupss = await this.whatsappGroupsRepository.find(findOptions);

    const data = await Promise.all(
      whatsappGroupss.map(async (whatsappGroups) => {
        const base = this.transformEntityToResponse(whatsappGroups);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<WhatsappGroups> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const whatsappGroups = await this.whatsappGroupsRepository.findOne({ 
      where: whereCondition
    });
    if (!whatsappGroups) return null;
    return this.transformEntityToResponse(whatsappGroups);
  }

  async update(id: string, whatsappGroupsDto: UpdateWhatsappGroupsDto, workspace: string): Promise<WhatsappGroups> {
    const whatsappGroups = await this.whatsappGroupsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!whatsappGroups) {
      throw new Error(`WhatsappGroups with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...whatsappGroupsDto };

    await this.whatsappGroupsRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const whatsappGroups = await this.whatsappGroupsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!whatsappGroups) {
      throw new Error(`WhatsappGroups with id ${id} not found in workspace ${workspace}`);
    }

    await this.whatsappGroupsRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(whatsappGroups: WhatsappGroupsEntity): WhatsappGroups {
    const responseData = {
      ...whatsappGroups,
      _id: whatsappGroups.id.toString(),
      createdAt: whatsappGroups.createdAt instanceof Date 
        ? whatsappGroups.createdAt.toISOString() 
        : whatsappGroups.createdAt,
      updatedAt: whatsappGroups.updatedAt instanceof Date 
        ? whatsappGroups.updatedAt.toISOString() 
        : whatsappGroups.updatedAt,
    };

    return new WhatsappGroups(responseData);
  }

  private async appendRelations(entity: WhatsappGroups): Promise<WhatsappGroups> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const manager = this.whatsappGroupsRepository.manager;

  /*
    if (entityData['members']) {
      try {
        const repository = manager.getRepository(PeopleEntity);
        const ids = this.normalizeToArray(entityData['members']);
        if (ids.length > 0) {
          const relatedEntities = await repository.find({
            where: { _id: In(ids) },
          });
          entityData['membersData'] = relatedEntities;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação members:`, error);
      }
    }
*/
    return new WhatsappGroups(entityData);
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
