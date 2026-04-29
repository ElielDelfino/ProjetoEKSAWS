import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, In } from "typeorm";
import { WhatsappMessagesEntity } from "./whatsapp-messages.entity";
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";
import { CreateWhatsappMessagesDto, UpdateWhatsappMessagesDto } from "../../dto";
import { WhatsappMessages } from "../../models";
import { WhatsappMessagesRepository } from "../whatsapp-messages.repository.interface";

@Injectable()
export class WhatsappMessagesSQLRepository implements WhatsappMessagesRepository {
  constructor(
    @InjectRepository(WhatsappMessagesEntity)
    private whatsappMessagesRepository: Repository<WhatsappMessagesEntity>
  ) {}

  async create(whatsappMessagesDto: CreateWhatsappMessagesDto, workspace: string, createdBy: string): Promise<WhatsappMessages> {
    const whatsappMessagesData = {
      ...whatsappMessagesDto,
      workspace,
      createdBy: whatsappMessagesDto.createdBy || createdBy,
    };
    
    const savedWhatsappMessages = await this.whatsappMessagesRepository.save(whatsappMessagesData as unknown as WhatsappMessagesEntity);
    return this.findById(savedWhatsappMessages.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: WhatsappMessages[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.whatsappMessagesRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.whatsappMessagesRepository.metadata;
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
    
    const whatsappMessagess = await this.whatsappMessagesRepository.find(findOptions);

    const data = await Promise.all(
      whatsappMessagess.map(async (whatsappMessages) => {
        const base = this.transformEntityToResponse(whatsappMessages);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<WhatsappMessages> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const whatsappMessages = await this.whatsappMessagesRepository.findOne({ 
      where: whereCondition
    });
    if (!whatsappMessages) return null;
    return this.transformEntityToResponse(whatsappMessages);
  }

  async update(id: string, whatsappMessagesDto: UpdateWhatsappMessagesDto, workspace: string): Promise<WhatsappMessages> {
    const whatsappMessages = await this.whatsappMessagesRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!whatsappMessages) {
      throw new Error(`WhatsappMessages with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...whatsappMessagesDto };

    await this.whatsappMessagesRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const whatsappMessages = await this.whatsappMessagesRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!whatsappMessages) {
      throw new Error(`WhatsappMessages with id ${id} not found in workspace ${workspace}`);
    }

    await this.whatsappMessagesRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(whatsappMessages: WhatsappMessagesEntity): WhatsappMessages {
    const responseData = {
      ...whatsappMessages,
      _id: whatsappMessages.id.toString(),
      createdAt: whatsappMessages.createdAt instanceof Date 
        ? whatsappMessages.createdAt.toISOString() 
        : whatsappMessages.createdAt,
      updatedAt: whatsappMessages.updatedAt instanceof Date 
        ? whatsappMessages.updatedAt.toISOString() 
        : whatsappMessages.updatedAt,
    };

    return new WhatsappMessages(responseData);
  }

  private async appendRelations(entity: WhatsappMessages): Promise<WhatsappMessages> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const manager = this.whatsappMessagesRepository.manager;

  /*
    if (entityData['people']) {
      try {
        const repository = manager.getRepository(PeopleEntity);
        const ids = this.normalizeToArray(entityData['people']);
        if (ids.length > 0) {
          const relatedEntities = await repository.find({
            where: { _id: In(ids) },
          });
          entityData['peopleData'] = relatedEntities;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação people:`, error);
      }
    }
*/
    return new WhatsappMessages(entityData);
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
