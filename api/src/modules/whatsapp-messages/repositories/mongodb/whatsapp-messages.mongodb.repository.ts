import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBWhatsappMessages, WhatsappMessagesDocument } from "./whatsapp-messages.schema";
import { CreateWhatsappMessagesDto, UpdateWhatsappMessagesDto } from "../../dto";
import { WhatsappMessages } from "../../models";
import { WhatsappMessagesRepository } from "../whatsapp-messages.repository.interface";

@Injectable()
export class WhatsappMessagesMongoDBRepository implements WhatsappMessagesRepository {
  constructor(
    @InjectModel(MongoDBWhatsappMessages.name)
    private whatsappMessagesModel: Model<WhatsappMessagesDocument>
  ) {}

  async create(whatsappMessagesDto: CreateWhatsappMessagesDto, workspace: string, createdBy: string): Promise<WhatsappMessages> {
    const whatsappMessagesData = {
      ...whatsappMessagesDto,
      workspace,
      createdBy: whatsappMessagesDto.createdBy || createdBy,
    };
    
    const createdWhatsappMessages = new this.whatsappMessagesModel(whatsappMessagesData);
    const savedWhatsappMessages = await createdWhatsappMessages.save();
    return this.transformDocumentToResponse(savedWhatsappMessages);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: WhatsappMessages[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.whatsappMessagesModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.whatsappMessagesModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let whatsappMessagessQuery = this.whatsappMessagesModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      whatsappMessagessQuery = whatsappMessagessQuery.skip(skip).limit(limit);
    }
    
    const whatsappMessagess = await whatsappMessagessQuery.lean();

    const data = await Promise.all(
      whatsappMessagess.map(async (whatsappMessages) => {
        const base = this.transformDocumentToResponse(whatsappMessages);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<WhatsappMessages> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const whatsappMessages = await this.whatsappMessagesModel.findOne(query).lean();
    if (!whatsappMessages) return null;
          const transformedwhatsappMessages = this.transformDocumentToResponse(whatsappMessages);
      return this.appendRelations(transformedwhatsappMessages);
      }

  async update(id: string, whatsappMessagesDto: UpdateWhatsappMessagesDto, workspace: string): Promise<WhatsappMessages> {
    const whatsappMessages = await this.whatsappMessagesModel.findOne({ _id: id, workspace });
    
    if (!whatsappMessages) {
      throw new Error(`WhatsappMessages with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...whatsappMessagesDto };

    const updatedWhatsappMessages = await this.whatsappMessagesModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedWhatsappMessages);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const whatsappMessages = await this.whatsappMessagesModel.findOne({ _id: id, workspace });
    
    if (!whatsappMessages) {
      throw new Error(`WhatsappMessages with id ${id} not found in workspace ${workspace}`);
    }

    await this.whatsappMessagesModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(whatsappMessages: any): WhatsappMessages {
    const responseData = {
      ...whatsappMessages,
      _id: whatsappMessages._id.toString(),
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
    const connection = this.whatsappMessagesModel.db;

    if (entityData['people']) {
      try {
        const model = connection.model('MongoDBPeople');
        const rawValue = entityData['people'];
        const ids = Array.isArray(rawValue) ? rawValue.filter(Boolean) : [rawValue].filter(Boolean);
        if (ids.length > 0) {
          const relatedDocuments = await model.find({ _id: { $in: ids } }).lean();
          entityData['peopleData'] = relatedDocuments;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação people:`, error);
      }
    }


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new WhatsappMessages(entityData);
  }
}
