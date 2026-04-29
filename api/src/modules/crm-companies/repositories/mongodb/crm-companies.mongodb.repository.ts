import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBCrmCompanies, CrmCompaniesDocument } from "./crm-companies.schema";
import { CreateCrmCompaniesDto, UpdateCrmCompaniesDto } from "../../dto";
import { CrmCompanies } from "../../models";
import { CrmCompaniesRepository } from "../crm-companies.repository.interface";

@Injectable()
export class CrmCompaniesMongoDBRepository implements CrmCompaniesRepository {
  constructor(
    @InjectModel(MongoDBCrmCompanies.name)
    private crmCompaniesModel: Model<CrmCompaniesDocument>
  ) {}

  async create(crmCompaniesDto: CreateCrmCompaniesDto, workspace: string, createdBy: string): Promise<CrmCompanies> {
    const crmCompaniesData = {
      ...crmCompaniesDto,
      workspace,
      createdBy: crmCompaniesDto.createdBy || createdBy,
    };
    
    const createdCrmCompanies = new this.crmCompaniesModel(crmCompaniesData);
    const savedCrmCompanies = await createdCrmCompanies.save();
    return this.transformDocumentToResponse(savedCrmCompanies);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: CrmCompanies[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.crmCompaniesModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.crmCompaniesModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let crmCompaniessQuery = this.crmCompaniesModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      crmCompaniessQuery = crmCompaniessQuery.skip(skip).limit(limit);
    }
    
    const crmCompaniess = await crmCompaniessQuery.lean();

    const data = await Promise.all(
      crmCompaniess.map(async (crmCompanies) => {
        const base = this.transformDocumentToResponse(crmCompanies);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<CrmCompanies> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const crmCompanies = await this.crmCompaniesModel.findOne(query).lean();
    if (!crmCompanies) return null;
          const transformedcrmCompanies = this.transformDocumentToResponse(crmCompanies);
      return this.appendRelations(transformedcrmCompanies);
      }

  async update(id: string, crmCompaniesDto: UpdateCrmCompaniesDto, workspace: string): Promise<CrmCompanies> {
    const crmCompanies = await this.crmCompaniesModel.findOne({ _id: id, workspace });
    
    if (!crmCompanies) {
      throw new Error(`CrmCompanies with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...crmCompaniesDto };

    const updatedCrmCompanies = await this.crmCompaniesModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedCrmCompanies);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const crmCompanies = await this.crmCompaniesModel.findOne({ _id: id, workspace });
    
    if (!crmCompanies) {
      throw new Error(`CrmCompanies with id ${id} not found in workspace ${workspace}`);
    }

    await this.crmCompaniesModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(crmCompanies: any): CrmCompanies {
    const responseData = {
      ...crmCompanies,
      _id: crmCompanies._id.toString(),
      createdAt: crmCompanies.createdAt instanceof Date 
        ? crmCompanies.createdAt.toISOString() 
        : crmCompanies.createdAt,
      updatedAt: crmCompanies.updatedAt instanceof Date 
        ? crmCompanies.updatedAt.toISOString() 
        : crmCompanies.updatedAt,
    };

    return new CrmCompanies(responseData);
  }

  private async appendRelations(entity: CrmCompanies): Promise<CrmCompanies> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.crmCompaniesModel.db;

    if (entityData['companyId']) {
      try {
        const model = connection.model('MongoDBCompanies');
        const relatedDocument = await model.findById(entityData['companyId']).lean();
        if (relatedDocument) {
          entityData['company'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação companyId:`, error);
      }
    }


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new CrmCompanies(entityData);
  }
}
