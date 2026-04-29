import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBWhatsappChatHistories, WhatsappChatHistoriesDocument } from "./whatsapp-chat-histories.schema";
import { CreateWhatsappChatHistoriesDto, UpdateWhatsappChatHistoriesDto } from "../../dto";
import { WhatsappChatHistories } from "../../models";
import { WhatsappChatHistoriesRepository } from "../whatsapp-chat-histories.repository.interface";

@Injectable()
export class WhatsappChatHistoriesMongoDBRepository implements WhatsappChatHistoriesRepository {
  constructor(
    @InjectModel(MongoDBWhatsappChatHistories.name)
    private whatsappChatHistoriesModel: Model<WhatsappChatHistoriesDocument>
  ) {}

  async create(whatsappChatHistoriesDto: CreateWhatsappChatHistoriesDto, workspace: string, createdBy: string): Promise<WhatsappChatHistories> {
    const whatsappChatHistoriesData = {
      ...whatsappChatHistoriesDto,
      workspace,
      createdBy: whatsappChatHistoriesDto.createdBy || createdBy,
    };
    
    const createdWhatsappChatHistories = new this.whatsappChatHistoriesModel(whatsappChatHistoriesData);
    const savedWhatsappChatHistories = await createdWhatsappChatHistories.save();
    return this.transformDocumentToResponse(savedWhatsappChatHistories);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: WhatsappChatHistories[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.whatsappChatHistoriesModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.whatsappChatHistoriesModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let whatsappChatHistoriessQuery = this.whatsappChatHistoriesModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      whatsappChatHistoriessQuery = whatsappChatHistoriessQuery.skip(skip).limit(limit);
    }
    
    const whatsappChatHistoriess = await whatsappChatHistoriessQuery.lean();

    const data = await Promise.all(
      whatsappChatHistoriess.map(async (whatsappChatHistories) => {
        const base = this.transformDocumentToResponse(whatsappChatHistories);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<WhatsappChatHistories> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const whatsappChatHistories = await this.whatsappChatHistoriesModel.findOne(query).lean();
    if (!whatsappChatHistories) return null;
          return this.transformDocumentToResponse(whatsappChatHistories);
      }

  async update(id: string, whatsappChatHistoriesDto: UpdateWhatsappChatHistoriesDto, workspace: string): Promise<WhatsappChatHistories> {
    const whatsappChatHistories = await this.whatsappChatHistoriesModel.findOne({ _id: id, workspace });
    
    if (!whatsappChatHistories) {
      throw new Error(`WhatsappChatHistories with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...whatsappChatHistoriesDto };

    const updatedWhatsappChatHistories = await this.whatsappChatHistoriesModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedWhatsappChatHistories);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const whatsappChatHistories = await this.whatsappChatHistoriesModel.findOne({ _id: id, workspace });
    
    if (!whatsappChatHistories) {
      throw new Error(`WhatsappChatHistories with id ${id} not found in workspace ${workspace}`);
    }

    await this.whatsappChatHistoriesModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(whatsappChatHistories: any): WhatsappChatHistories {
    const responseData = {
      ...whatsappChatHistories,
      _id: whatsappChatHistories._id.toString(),
      createdAt: whatsappChatHistories.createdAt instanceof Date 
        ? whatsappChatHistories.createdAt.toISOString() 
        : whatsappChatHistories.createdAt,
      updatedAt: whatsappChatHistories.updatedAt instanceof Date 
        ? whatsappChatHistories.updatedAt.toISOString() 
        : whatsappChatHistories.updatedAt,
    };

    return new WhatsappChatHistories(responseData);
  }

  private async appendRelations(entity: WhatsappChatHistories): Promise<WhatsappChatHistories> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.whatsappChatHistoriesModel.db;


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new WhatsappChatHistories(entityData);
  }
}
