import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBWhatsappGroups, WhatsappGroupsDocument } from "./whatsapp-groups.schema";
import { CreateWhatsappGroupsDto, UpdateWhatsappGroupsDto } from "../../dto";
import { WhatsappGroups } from "../../models";
import { WhatsappGroupsRepository } from "../whatsapp-groups.repository.interface";

@Injectable()
export class WhatsappGroupsMongoDBRepository implements WhatsappGroupsRepository {
  constructor(
    @InjectModel(MongoDBWhatsappGroups.name)
    private whatsappGroupsModel: Model<WhatsappGroupsDocument>
  ) {}

  async create(whatsappGroupsDto: CreateWhatsappGroupsDto, workspace: string, createdBy: string): Promise<WhatsappGroups> {
    const whatsappGroupsData = {
      ...whatsappGroupsDto,
      workspace,
      createdBy: whatsappGroupsDto.createdBy || createdBy,
    };
    
    const createdWhatsappGroups = new this.whatsappGroupsModel(whatsappGroupsData);
    const savedWhatsappGroups = await createdWhatsappGroups.save();
    return this.transformDocumentToResponse(savedWhatsappGroups);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: WhatsappGroups[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.whatsappGroupsModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.whatsappGroupsModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let whatsappGroupssQuery = this.whatsappGroupsModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      whatsappGroupssQuery = whatsappGroupssQuery.skip(skip).limit(limit);
    }
    
    const whatsappGroupss = await whatsappGroupssQuery.lean();

    const data = await Promise.all(
      whatsappGroupss.map(async (whatsappGroups) => {
        const base = this.transformDocumentToResponse(whatsappGroups);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<WhatsappGroups> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const whatsappGroups = await this.whatsappGroupsModel.findOne(query).lean();
    if (!whatsappGroups) return null;
          const transformedwhatsappGroups = this.transformDocumentToResponse(whatsappGroups);
      return this.appendRelations(transformedwhatsappGroups);
      }

  async update(id: string, whatsappGroupsDto: UpdateWhatsappGroupsDto, workspace: string): Promise<WhatsappGroups> {
    const whatsappGroups = await this.whatsappGroupsModel.findOne({ _id: id, workspace });
    
    if (!whatsappGroups) {
      throw new Error(`WhatsappGroups with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...whatsappGroupsDto };

    const updatedWhatsappGroups = await this.whatsappGroupsModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedWhatsappGroups);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const whatsappGroups = await this.whatsappGroupsModel.findOne({ _id: id, workspace });
    
    if (!whatsappGroups) {
      throw new Error(`WhatsappGroups with id ${id} not found in workspace ${workspace}`);
    }

    await this.whatsappGroupsModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(whatsappGroups: any): WhatsappGroups {
    const responseData = {
      ...whatsappGroups,
      _id: whatsappGroups._id.toString(),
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
    const connection = this.whatsappGroupsModel.db;

    if (entityData['members']) {
      try {
        const model = connection.model('MongoDBPeople');
        const rawValue = entityData['members'];
        const ids = Array.isArray(rawValue) ? rawValue.filter(Boolean) : [rawValue].filter(Boolean);
        if (ids.length > 0) {
          const relatedDocuments = await model.find({ _id: { $in: ids } }).lean();
          entityData['membersData'] = relatedDocuments;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação members:`, error);
      }
    }


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new WhatsappGroups(entityData);
  }
}
