import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBGatewayCreditCards, GatewayCreditCardsDocument } from "./gateway-credit-cards.schema";
import { CreateGatewayCreditCardsDto, UpdateGatewayCreditCardsDto } from "../../dto";
import { GatewayCreditCards } from "../../models";
import { GatewayCreditCardsRepository } from "../gateway-credit-cards.repository.interface";

@Injectable()
export class GatewayCreditCardsMongoDBRepository implements GatewayCreditCardsRepository {
  constructor(
    @InjectModel(MongoDBGatewayCreditCards.name)
    private gatewayCreditCardsModel: Model<GatewayCreditCardsDocument>
  ) {}

  async create(gatewayCreditCardsDto: CreateGatewayCreditCardsDto, workspace: string, createdBy: string): Promise<GatewayCreditCards> {
    const gatewayCreditCardsData = {
      ...gatewayCreditCardsDto,
      workspace,
      createdBy: gatewayCreditCardsDto.createdBy || createdBy,
    };
    
    const createdGatewayCreditCards = new this.gatewayCreditCardsModel(gatewayCreditCardsData);
    const savedGatewayCreditCards = await createdGatewayCreditCards.save();
    return this.transformDocumentToResponse(savedGatewayCreditCards);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: GatewayCreditCards[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.gatewayCreditCardsModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.gatewayCreditCardsModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let gatewayCreditCardssQuery = this.gatewayCreditCardsModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      gatewayCreditCardssQuery = gatewayCreditCardssQuery.skip(skip).limit(limit);
    }
    
    const gatewayCreditCardss = await gatewayCreditCardssQuery.lean();

    const data = await Promise.all(
      gatewayCreditCardss.map(async (gatewayCreditCards) => {
        const base = this.transformDocumentToResponse(gatewayCreditCards);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<GatewayCreditCards> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const gatewayCreditCards = await this.gatewayCreditCardsModel.findOne(query).lean();
    if (!gatewayCreditCards) return null;
          return this.transformDocumentToResponse(gatewayCreditCards);
      }

  async update(id: string, gatewayCreditCardsDto: UpdateGatewayCreditCardsDto, workspace: string): Promise<GatewayCreditCards> {
    const gatewayCreditCards = await this.gatewayCreditCardsModel.findOne({ _id: id, workspace });
    
    if (!gatewayCreditCards) {
      throw new Error(`GatewayCreditCards with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...gatewayCreditCardsDto };

    const updatedGatewayCreditCards = await this.gatewayCreditCardsModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedGatewayCreditCards);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const gatewayCreditCards = await this.gatewayCreditCardsModel.findOne({ _id: id, workspace });
    
    if (!gatewayCreditCards) {
      throw new Error(`GatewayCreditCards with id ${id} not found in workspace ${workspace}`);
    }

    await this.gatewayCreditCardsModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(gatewayCreditCards: any): GatewayCreditCards {
    const responseData = {
      ...gatewayCreditCards,
      _id: gatewayCreditCards._id.toString(),
      createdAt: gatewayCreditCards.createdAt instanceof Date 
        ? gatewayCreditCards.createdAt.toISOString() 
        : gatewayCreditCards.createdAt,
      updatedAt: gatewayCreditCards.updatedAt instanceof Date 
        ? gatewayCreditCards.updatedAt.toISOString() 
        : gatewayCreditCards.updatedAt,
    };

    return new GatewayCreditCards(responseData);
  }

  private async appendRelations(entity: GatewayCreditCards): Promise<GatewayCreditCards> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.gatewayCreditCardsModel.db;


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new GatewayCreditCards(entityData);
  }
}
