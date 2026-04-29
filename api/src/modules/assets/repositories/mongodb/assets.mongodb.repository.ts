import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBAssets, AssetsDocument } from "./assets.schema";
import { CreateAssetsDto, UpdateAssetsDto } from "../../dto";
import { Assets } from "../../models";
import { AssetsRepository } from "../assets.repository.interface";

@Injectable()
export class AssetsMongoDBRepository implements AssetsRepository {
  constructor(
    @InjectModel(MongoDBAssets.name)
    private assetsModel: Model<AssetsDocument>
  ) {}

  async create(assetsDto: CreateAssetsDto, workspace: string, createdBy: string): Promise<Assets> {
    const assetsData = {
      ...assetsDto,
      workspace,
      createdBy: assetsDto.createdBy || createdBy,
    };
    
    const createdAssets = new this.assetsModel(assetsData);
    const savedAssets = await createdAssets.save();
    return this.transformDocumentToResponse(savedAssets);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Assets[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.assetsModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.assetsModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let assetssQuery = this.assetsModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      assetssQuery = assetssQuery.skip(skip).limit(limit);
    }
    
    const assetss = await assetssQuery.lean();

    const data = await Promise.all(
      assetss.map(async (assets) => {
        const base = this.transformDocumentToResponse(assets);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Assets> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const assets = await this.assetsModel.findOne(query).lean();
    if (!assets) return null;
          const transformedassets = this.transformDocumentToResponse(assets);
      return this.appendRelations(transformedassets);
      }

  async update(id: string, assetsDto: UpdateAssetsDto, workspace: string): Promise<Assets> {
    const assets = await this.assetsModel.findOne({ _id: id, workspace });
    
    if (!assets) {
      throw new Error(`Assets with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...assetsDto };

    const updatedAssets = await this.assetsModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedAssets);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const assets = await this.assetsModel.findOne({ _id: id, workspace });
    
    if (!assets) {
      throw new Error(`Assets with id ${id} not found in workspace ${workspace}`);
    }

    await this.assetsModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(assets: any): Assets {
    const responseData = {
      ...assets,
      _id: assets._id.toString(),
      createdAt: assets.createdAt instanceof Date 
        ? assets.createdAt.toISOString() 
        : assets.createdAt,
      updatedAt: assets.updatedAt instanceof Date 
        ? assets.updatedAt.toISOString() 
        : assets.updatedAt,
    };

    return new Assets(responseData);
  }

  private async appendRelations(entity: Assets): Promise<Assets> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.assetsModel.db;

    if (entityData['personId']) {
      try {
        const model = connection.model('MongoDBPeople');
        const relatedDocument = await model.findById(entityData['personId']).lean();
        if (relatedDocument) {
          entityData['person'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação personId:`, error);
      }
    }

    if (entityData['financeId']) {
      try {
        const model = connection.model('MongoDBFinances');
        const relatedDocument = await model.findById(entityData['financeId']).lean();
        if (relatedDocument) {
          entityData['finance'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação financeId:`, error);
      }
    }


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new Assets(entityData);
  }
}
