import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBCompanies, CompaniesDocument } from "./companies.schema";
import { CreateCompaniesDto, UpdateCompaniesDto } from "../../dto";
import { Companies } from "../../models";
import { CompaniesRepository } from "../companies.repository.interface";

@Injectable()
export class CompaniesMongoDBRepository implements CompaniesRepository {
  constructor(
    @InjectModel(MongoDBCompanies.name)
    private companiesModel: Model<CompaniesDocument>
  ) {}

  async create(companiesDto: CreateCompaniesDto, workspace: string, createdBy: string): Promise<Companies> {
    if (companiesDto.cnpj !== undefined && companiesDto.cnpj !== null) {
      const existingCompanies = await this.companiesModel.findOne({ 
        cnpj: companiesDto.cnpj, 
        workspace 
      });
      if (existingCompanies) {
        throw new Error(`cnpj must be unique. A record with this cnpj already exists.`);
      }
    }
    const companiesData = {
      ...companiesDto,
      workspace,
      createdBy: companiesDto.createdBy || createdBy,
    };
    
    const createdCompanies = new this.companiesModel(companiesData);
    const savedCompanies = await createdCompanies.save();
    return this.transformDocumentToResponse(savedCompanies);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Companies[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.companiesModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.companiesModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let companiessQuery = this.companiesModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      companiessQuery = companiessQuery.skip(skip).limit(limit);
    }
    
    const companiess = await companiessQuery.lean();

    const data = await Promise.all(
      companiess.map(async (companies) => {
        const base = this.transformDocumentToResponse(companies);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Companies> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const companies = await this.companiesModel.findOne(query).lean();
    if (!companies) return null;
          const transformedcompanies = this.transformDocumentToResponse(companies);
      return this.appendRelations(transformedcompanies);
      }

  async update(id: string, companiesDto: UpdateCompaniesDto, workspace: string): Promise<Companies> {
    const companies = await this.companiesModel.findOne({ _id: id, workspace });
    
    if (!companies) {
      throw new Error(`Companies with id ${id} not found in workspace ${workspace}`);
    }

    if (companiesDto.cnpj !== undefined && companiesDto.cnpj !== null) {
      const existingCompanies = await this.companiesModel.findOne({ 
        cnpj: companiesDto.cnpj, 
        workspace,
        _id: { $ne: id }
      });
      if (existingCompanies) {
        throw new Error(`cnpj must be unique. A record with this cnpj already exists.`);
      }
    }
    const updateData: any = { ...companiesDto };

    const updatedCompanies = await this.companiesModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedCompanies);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const companies = await this.companiesModel.findOne({ _id: id, workspace });
    
    if (!companies) {
      throw new Error(`Companies with id ${id} not found in workspace ${workspace}`);
    }

    await this.companiesModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(companies: any): Companies {
    const responseData = {
      ...companies,
      _id: companies._id.toString(),
      createdAt: companies.createdAt instanceof Date 
        ? companies.createdAt.toISOString() 
        : companies.createdAt,
      updatedAt: companies.updatedAt instanceof Date 
        ? companies.updatedAt.toISOString() 
        : companies.updatedAt,
    };

    return new Companies(responseData);
  }

  private async appendRelations(entity: Companies): Promise<Companies> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.companiesModel.db;

    if (entityData['companyPartnersId']) {
      try {
        const model = connection.model('MongoDBPeople');
        const rawValue = entityData['companyPartnersId'];
        const ids = Array.isArray(rawValue) ? rawValue.filter(Boolean) : [rawValue].filter(Boolean);
        if (ids.length > 0) {
          const relatedDocuments = await model.find({ _id: { $in: ids } }).lean();
          entityData['companyPartners'] = relatedDocuments;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação companyPartnersId:`, error);
      }
    }


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new Companies(entityData);
  }
}
