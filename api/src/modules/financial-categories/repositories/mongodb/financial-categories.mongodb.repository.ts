import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBFinancialCategories, FinancialCategoriesDocument } from "./financial-categories.schema";
import { CreateFinancialCategoriesDto, UpdateFinancialCategoriesDto } from "../../dto";
import { FinancialCategories } from "../../models";
import { FinancialCategoriesRepository } from "../financial-categories.repository.interface";

@Injectable()
export class FinancialCategoriesMongoDBRepository implements FinancialCategoriesRepository {
  constructor(
    @InjectModel(MongoDBFinancialCategories.name)
    private financialCategoriesModel: Model<FinancialCategoriesDocument>
  ) {}

  async create(financialCategoriesDto: CreateFinancialCategoriesDto, workspace: string, createdBy: string): Promise<FinancialCategories> {
    const financialCategoriesData = {
      ...financialCategoriesDto,
      workspace,
      createdBy: financialCategoriesDto.createdBy || createdBy,
    };
    
    const createdFinancialCategories = new this.financialCategoriesModel(financialCategoriesData);
    const savedFinancialCategories = await createdFinancialCategories.save();
    return this.transformDocumentToResponse(savedFinancialCategories);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: FinancialCategories[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.financialCategoriesModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.financialCategoriesModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let financialCategoriessQuery = this.financialCategoriesModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      financialCategoriessQuery = financialCategoriessQuery.skip(skip).limit(limit);
    }
    
    const financialCategoriess = await financialCategoriessQuery.lean();

    const data = await Promise.all(
      financialCategoriess.map(async (financialCategories) => {
        const base = this.transformDocumentToResponse(financialCategories);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<FinancialCategories> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const financialCategories = await this.financialCategoriesModel.findOne(query).lean();
    if (!financialCategories) return null;
          const transformedfinancialCategories = this.transformDocumentToResponse(financialCategories);
      return this.appendRelations(transformedfinancialCategories);
      }

  async update(id: string, financialCategoriesDto: UpdateFinancialCategoriesDto, workspace: string): Promise<FinancialCategories> {
    const financialCategories = await this.financialCategoriesModel.findOne({ _id: id, workspace });
    
    if (!financialCategories) {
      throw new Error(`FinancialCategories with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...financialCategoriesDto };

    const updatedFinancialCategories = await this.financialCategoriesModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedFinancialCategories);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const financialCategories = await this.financialCategoriesModel.findOne({ _id: id, workspace });
    
    if (!financialCategories) {
      throw new Error(`FinancialCategories with id ${id} not found in workspace ${workspace}`);
    }

    await this.financialCategoriesModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(financialCategories: any): FinancialCategories {
    const responseData = {
      ...financialCategories,
      _id: financialCategories._id.toString(),
      createdAt: financialCategories.createdAt instanceof Date 
        ? financialCategories.createdAt.toISOString() 
        : financialCategories.createdAt,
      updatedAt: financialCategories.updatedAt instanceof Date 
        ? financialCategories.updatedAt.toISOString() 
        : financialCategories.updatedAt,
    };

    return new FinancialCategories(responseData);
  }

  private async appendRelations(entity: FinancialCategories): Promise<FinancialCategories> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.financialCategoriesModel.db;

    if (entityData['parentCategoryId']) {
      try {
        const model = connection.model('MongoDBFinancialCategories');
        const relatedDocument = await model.findById(entityData['parentCategoryId']).lean();
        if (relatedDocument) {
          entityData['parentCategory'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação parentCategoryId:`, error);
      }
    }


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new FinancialCategories(entityData);
  }
}
