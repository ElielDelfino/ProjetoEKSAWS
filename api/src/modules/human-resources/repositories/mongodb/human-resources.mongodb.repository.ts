import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBHumanResources, HumanResourcesDocument } from "./human-resources.schema";
import { CreateHumanResourcesDto, UpdateHumanResourcesDto } from "../../dto";
import { HumanResources } from "../../models";
import { HumanResourcesRepository } from "../human-resources.repository.interface";

@Injectable()
export class HumanResourcesMongoDBRepository implements HumanResourcesRepository {
  constructor(
    @InjectModel(MongoDBHumanResources.name)
    private humanResourcesModel: Model<HumanResourcesDocument>
  ) {}

  async create(humanResourcesDto: CreateHumanResourcesDto, workspace: string, createdBy: string): Promise<HumanResources> {
    const humanResourcesData = {
      ...humanResourcesDto,
      workspace,
      createdBy: humanResourcesDto.createdBy || createdBy,
    };
    
    const createdHumanResources = new this.humanResourcesModel(humanResourcesData);
    const savedHumanResources = await createdHumanResources.save();
    return this.transformDocumentToResponse(savedHumanResources);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: HumanResources[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.humanResourcesModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.humanResourcesModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let humanResourcessQuery = this.humanResourcesModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      humanResourcessQuery = humanResourcessQuery.skip(skip).limit(limit);
    }
    
    const humanResourcess = await humanResourcessQuery.lean();

    const data = await Promise.all(
      humanResourcess.map(async (humanResources) => {
        const base = this.transformDocumentToResponse(humanResources);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<HumanResources> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const humanResources = await this.humanResourcesModel.findOne(query).lean();
    if (!humanResources) return null;
          const transformedhumanResources = this.transformDocumentToResponse(humanResources);
      return this.appendRelations(transformedhumanResources);
      }

  async update(id: string, humanResourcesDto: UpdateHumanResourcesDto, workspace: string): Promise<HumanResources> {
    const humanResources = await this.humanResourcesModel.findOne({ _id: id, workspace });
    
    if (!humanResources) {
      throw new Error(`HumanResources with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...humanResourcesDto };

    const updatedHumanResources = await this.humanResourcesModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedHumanResources);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const humanResources = await this.humanResourcesModel.findOne({ _id: id, workspace });
    
    if (!humanResources) {
      throw new Error(`HumanResources with id ${id} not found in workspace ${workspace}`);
    }

    await this.humanResourcesModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(humanResources: any): HumanResources {
    const responseData = {
      ...humanResources,
      _id: humanResources._id.toString(),
      createdAt: humanResources.createdAt instanceof Date 
        ? humanResources.createdAt.toISOString() 
        : humanResources.createdAt,
      updatedAt: humanResources.updatedAt instanceof Date 
        ? humanResources.updatedAt.toISOString() 
        : humanResources.updatedAt,
    };

    return new HumanResources(responseData);
  }

  private async appendRelations(entity: HumanResources): Promise<HumanResources> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.humanResourcesModel.db;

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

    if (entityData['jobId']) {
      try {
        const model = connection.model('MongoDBJobs');
        const relatedDocument = await model.findById(entityData['jobId']).lean();
        if (relatedDocument) {
          entityData['job'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação jobId:`, error);
      }
    }

    if (entityData['jobPositionId']) {
      try {
        const model = connection.model('MongoDBJobPositions');
        const relatedDocument = await model.findById(entityData['jobPositionId']).lean();
        if (relatedDocument) {
          entityData['jobPosition'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação jobPositionId:`, error);
      }
    }

    if (entityData['humanResourceSkillsId']) {
      try {
        const model = connection.model('MongoDBSkills');
        const rawValue = entityData['humanResourceSkillsId'];
        const ids = Array.isArray(rawValue) ? rawValue.filter(Boolean) : [rawValue].filter(Boolean);
        if (ids.length > 0) {
          const relatedDocuments = await model.find({ _id: { $in: ids } }).lean();
          entityData['humanResourceSkills'] = relatedDocuments;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação humanResourceSkillsId:`, error);
      }
    }


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new HumanResources(entityData);
  }
}
