import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBTags, TagsDocument } from "./tags.schema";
import { CreateTagsDto, UpdateTagsDto } from "../../dto";
import { Tags } from "../../models";
import { TagsRepository } from "../tags.repository.interface";

@Injectable()
export class TagsMongoDBRepository implements TagsRepository {
  constructor(
    @InjectModel(MongoDBTags.name)
    private tagsModel: Model<TagsDocument>
  ) {}

  async create(tagsDto: CreateTagsDto, workspace: string, createdBy: string): Promise<Tags> {
    if (tagsDto.name !== undefined && tagsDto.name !== null) {
      const existingTags = await this.tagsModel.findOne({ 
        name: tagsDto.name, 
        workspace 
      });
      if (existingTags) {
        throw new Error(`name must be unique. A record with this name already exists.`);
      }
    }
    if (tagsDto.identifier !== undefined && tagsDto.identifier !== null) {
      const existingTags = await this.tagsModel.findOne({ 
        identifier: tagsDto.identifier, 
        workspace 
      });
      if (existingTags) {
        throw new Error(`identifier must be unique. A record with this identifier already exists.`);
      }
    }
    const tagsData = {
      ...tagsDto,
      workspace,
      createdBy: tagsDto.createdBy || createdBy,
    };
    
    const createdTags = new this.tagsModel(tagsData);
    const savedTags = await createdTags.save();
    return this.transformDocumentToResponse(savedTags);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Tags[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.tagsModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.tagsModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let tagssQuery = this.tagsModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      tagssQuery = tagssQuery.skip(skip).limit(limit);
    }
    
    const tagss = await tagssQuery.lean();

    const data = await Promise.all(
      tagss.map(async (tags) => {
        const base = this.transformDocumentToResponse(tags);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Tags> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const tags = await this.tagsModel.findOne(query).lean();
    if (!tags) return null;
          return this.transformDocumentToResponse(tags);
      }

  async update(id: string, tagsDto: UpdateTagsDto, workspace: string): Promise<Tags> {
    const tags = await this.tagsModel.findOne({ _id: id, workspace });
    
    if (!tags) {
      throw new Error(`Tags with id ${id} not found in workspace ${workspace}`);
    }

    if (tagsDto.name !== undefined && tagsDto.name !== null) {
      const existingTags = await this.tagsModel.findOne({ 
        name: tagsDto.name, 
        workspace,
        _id: { $ne: id }
      });
      if (existingTags) {
        throw new Error(`name must be unique. A record with this name already exists.`);
      }
    }
    if (tagsDto.identifier !== undefined && tagsDto.identifier !== null) {
      const existingTags = await this.tagsModel.findOne({ 
        identifier: tagsDto.identifier, 
        workspace,
        _id: { $ne: id }
      });
      if (existingTags) {
        throw new Error(`identifier must be unique. A record with this identifier already exists.`);
      }
    }
    const updateData: any = { ...tagsDto };

    const updatedTags = await this.tagsModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedTags);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const tags = await this.tagsModel.findOne({ _id: id, workspace });
    
    if (!tags) {
      throw new Error(`Tags with id ${id} not found in workspace ${workspace}`);
    }

    await this.tagsModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(tags: any): Tags {
    const responseData = {
      ...tags,
      _id: tags._id.toString(),
      createdAt: tags.createdAt instanceof Date 
        ? tags.createdAt.toISOString() 
        : tags.createdAt,
      updatedAt: tags.updatedAt instanceof Date 
        ? tags.updatedAt.toISOString() 
        : tags.updatedAt,
    };

    return new Tags(responseData);
  }

  private async appendRelations(entity: Tags): Promise<Tags> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.tagsModel.db;


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new Tags(entityData);
  }
}
