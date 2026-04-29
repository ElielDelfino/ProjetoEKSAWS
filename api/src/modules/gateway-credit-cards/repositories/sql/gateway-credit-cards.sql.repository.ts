import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { GatewayCreditCardsEntity } from "./gateway-credit-cards.entity";
import { CreateGatewayCreditCardsDto, UpdateGatewayCreditCardsDto } from "../../dto";
import { GatewayCreditCards } from "../../models";
import { GatewayCreditCardsRepository } from "../gateway-credit-cards.repository.interface";

@Injectable()
export class GatewayCreditCardsSQLRepository implements GatewayCreditCardsRepository {
  constructor(
    @InjectRepository(GatewayCreditCardsEntity)
    private gatewayCreditCardsRepository: Repository<GatewayCreditCardsEntity>
  ) {}

  async create(gatewayCreditCardsDto: CreateGatewayCreditCardsDto, workspace: string, createdBy: string): Promise<GatewayCreditCards> {
    const gatewayCreditCardsData = {
      ...gatewayCreditCardsDto,
      workspace,
      createdBy: gatewayCreditCardsDto.createdBy || createdBy,
    };
    
    const savedGatewayCreditCards = await this.gatewayCreditCardsRepository.save(gatewayCreditCardsData as unknown as GatewayCreditCardsEntity);
    return this.findById(savedGatewayCreditCards.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: GatewayCreditCards[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.gatewayCreditCardsRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.gatewayCreditCardsRepository.metadata;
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
    
    const gatewayCreditCardss = await this.gatewayCreditCardsRepository.find(findOptions);

    const data = gatewayCreditCardss.map((gatewayCreditCards) =>
      this.transformEntityToResponse(gatewayCreditCards)
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<GatewayCreditCards> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const gatewayCreditCards = await this.gatewayCreditCardsRepository.findOne({ 
      where: whereCondition
    });
    if (!gatewayCreditCards) return null;
    return this.transformEntityToResponse(gatewayCreditCards);
  }

  async update(id: string, gatewayCreditCardsDto: UpdateGatewayCreditCardsDto, workspace: string): Promise<GatewayCreditCards> {
    const gatewayCreditCards = await this.gatewayCreditCardsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!gatewayCreditCards) {
      throw new Error(`GatewayCreditCards with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...gatewayCreditCardsDto };

    await this.gatewayCreditCardsRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const gatewayCreditCards = await this.gatewayCreditCardsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!gatewayCreditCards) {
      throw new Error(`GatewayCreditCards with id ${id} not found in workspace ${workspace}`);
    }

    await this.gatewayCreditCardsRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(gatewayCreditCards: GatewayCreditCardsEntity): GatewayCreditCards {
    const responseData = {
      ...gatewayCreditCards,
      _id: gatewayCreditCards.id.toString(),
      createdAt: gatewayCreditCards.createdAt instanceof Date 
        ? gatewayCreditCards.createdAt.toISOString() 
        : gatewayCreditCards.createdAt,
      updatedAt: gatewayCreditCards.updatedAt instanceof Date 
        ? gatewayCreditCards.updatedAt.toISOString() 
        : gatewayCreditCards.updatedAt,
    };

    return new GatewayCreditCards(responseData);
  }

}
