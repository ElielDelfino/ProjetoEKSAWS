import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBCrmPeople, CrmPeopleDocument } from "./crm-people.schema";
import { CreateCrmPeopleDto, UpdateCrmPeopleDto } from "../../dto";
import { CrmPeople } from "../../models";
import { CrmPeopleRepository } from "../crm-people.repository.interface";

@Injectable()
export class CrmPeopleMongoDBRepository implements CrmPeopleRepository {
  constructor(
    @InjectModel(MongoDBCrmPeople.name)
    private crmPeopleModel: Model<CrmPeopleDocument>
  ) {}

  async create(crmPeopleDto: CreateCrmPeopleDto, workspace: string, createdBy: string): Promise<CrmPeople> {
    const crmPeopleData = {
      ...crmPeopleDto,
      workspace,
      createdBy: crmPeopleDto.createdBy || createdBy,
    };
    
    const createdCrmPeople = new this.crmPeopleModel(crmPeopleData);
    const savedCrmPeople = await createdCrmPeople.save();
    return this.transformDocumentToResponse(savedCrmPeople);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: CrmPeople[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.crmPeopleModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.crmPeopleModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let crmPeoplesQuery = this.crmPeopleModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      crmPeoplesQuery = crmPeoplesQuery.skip(skip).limit(limit);
    }
    
    const crmPeoples = await crmPeoplesQuery.lean();

    const data = await Promise.all(
      crmPeoples.map(async (crmPeople) => {
        const base = this.transformDocumentToResponse(crmPeople);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<CrmPeople> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const crmPeople = await this.crmPeopleModel.findOne(query).lean();
    if (!crmPeople) return null;
          const transformedcrmPeople = this.transformDocumentToResponse(crmPeople);
      return this.appendRelations(transformedcrmPeople);
      }

  async update(id: string, crmPeopleDto: UpdateCrmPeopleDto, workspace: string): Promise<CrmPeople> {
    const crmPeople = await this.crmPeopleModel.findOne({ _id: id, workspace });
    
    if (!crmPeople) {
      throw new Error(`CrmPeople with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...crmPeopleDto };

    const updatedCrmPeople = await this.crmPeopleModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedCrmPeople);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const crmPeople = await this.crmPeopleModel.findOne({ _id: id, workspace });
    
    if (!crmPeople) {
      throw new Error(`CrmPeople with id ${id} not found in workspace ${workspace}`);
    }

    await this.crmPeopleModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(crmPeople: any): CrmPeople {
    const responseData = {
      ...crmPeople,
      _id: crmPeople._id.toString(),
      createdAt: crmPeople.createdAt instanceof Date 
        ? crmPeople.createdAt.toISOString() 
        : crmPeople.createdAt,
      updatedAt: crmPeople.updatedAt instanceof Date 
        ? crmPeople.updatedAt.toISOString() 
        : crmPeople.updatedAt,
    };

    return new CrmPeople(responseData);
  }

  private async appendRelations(entity: CrmPeople): Promise<CrmPeople> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.crmPeopleModel.db;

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


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new CrmPeople(entityData);
  }
}
