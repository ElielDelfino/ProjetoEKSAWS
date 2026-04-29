import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { WhatsappChatHistoriesEntity } from "./whatsapp-chat-histories.entity";
import { CreateWhatsappChatHistoriesDto, UpdateWhatsappChatHistoriesDto } from "../../dto";
import { WhatsappChatHistories } from "../../models";
import { WhatsappChatHistoriesRepository } from "../whatsapp-chat-histories.repository.interface";

@Injectable()
export class WhatsappChatHistoriesSQLRepository implements WhatsappChatHistoriesRepository {
  constructor(
    @InjectRepository(WhatsappChatHistoriesEntity)
    private whatsappChatHistoriesRepository: Repository<WhatsappChatHistoriesEntity>
  ) {}

  async create(whatsappChatHistoriesDto: CreateWhatsappChatHistoriesDto, workspace: string, createdBy: string): Promise<WhatsappChatHistories> {
    const whatsappChatHistoriesData = {
      ...whatsappChatHistoriesDto,
      workspace,
      createdBy: whatsappChatHistoriesDto.createdBy || createdBy,
    };
    
    const savedWhatsappChatHistories = await this.whatsappChatHistoriesRepository.save(whatsappChatHistoriesData as unknown as WhatsappChatHistoriesEntity);
    return this.findById(savedWhatsappChatHistories.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: WhatsappChatHistories[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.whatsappChatHistoriesRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.whatsappChatHistoriesRepository.metadata;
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
    
    const whatsappChatHistoriess = await this.whatsappChatHistoriesRepository.find(findOptions);

    const data = whatsappChatHistoriess.map((whatsappChatHistories) =>
      this.transformEntityToResponse(whatsappChatHistories)
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<WhatsappChatHistories> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const whatsappChatHistories = await this.whatsappChatHistoriesRepository.findOne({ 
      where: whereCondition
    });
    if (!whatsappChatHistories) return null;
    return this.transformEntityToResponse(whatsappChatHistories);
  }

  async update(id: string, whatsappChatHistoriesDto: UpdateWhatsappChatHistoriesDto, workspace: string): Promise<WhatsappChatHistories> {
    const whatsappChatHistories = await this.whatsappChatHistoriesRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!whatsappChatHistories) {
      throw new Error(`WhatsappChatHistories with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...whatsappChatHistoriesDto };

    await this.whatsappChatHistoriesRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const whatsappChatHistories = await this.whatsappChatHistoriesRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!whatsappChatHistories) {
      throw new Error(`WhatsappChatHistories with id ${id} not found in workspace ${workspace}`);
    }

    await this.whatsappChatHistoriesRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(whatsappChatHistories: WhatsappChatHistoriesEntity): WhatsappChatHistories {
    const responseData = {
      ...whatsappChatHistories,
      _id: whatsappChatHistories.id.toString(),
      createdAt: whatsappChatHistories.createdAt instanceof Date 
        ? whatsappChatHistories.createdAt.toISOString() 
        : whatsappChatHistories.createdAt,
      updatedAt: whatsappChatHistories.updatedAt instanceof Date 
        ? whatsappChatHistories.updatedAt.toISOString() 
        : whatsappChatHistories.updatedAt,
    };

    return new WhatsappChatHistories(responseData);
  }

}
