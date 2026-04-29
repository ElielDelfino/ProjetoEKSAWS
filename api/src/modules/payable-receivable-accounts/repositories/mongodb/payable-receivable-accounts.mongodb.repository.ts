import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBPayableReceivableAccounts, PayableReceivableAccountsDocument } from "./payable-receivable-accounts.schema";
import { CreatePayableReceivableAccountsDto, UpdatePayableReceivableAccountsDto } from "../../dto";
import { PayableReceivableAccounts } from "../../models";
import { PayableReceivableAccountsRepository } from "../payable-receivable-accounts.repository.interface";

@Injectable()
export class PayableReceivableAccountsMongoDBRepository implements PayableReceivableAccountsRepository {
  constructor(
    @InjectModel(MongoDBPayableReceivableAccounts.name)
    private payableReceivableAccountsModel: Model<PayableReceivableAccountsDocument>
  ) {}

  async create(payableReceivableAccountsDto: CreatePayableReceivableAccountsDto, workspace: string, createdBy: string): Promise<PayableReceivableAccounts> {
    const payableReceivableAccountsData = {
      ...payableReceivableAccountsDto,
      workspace,
      createdBy: payableReceivableAccountsDto.createdBy || createdBy,
    };
    
    const createdPayableReceivableAccounts = new this.payableReceivableAccountsModel(payableReceivableAccountsData);
    const savedPayableReceivableAccounts = await createdPayableReceivableAccounts.save();
    return this.transformDocumentToResponse(savedPayableReceivableAccounts);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: PayableReceivableAccounts[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.payableReceivableAccountsModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.payableReceivableAccountsModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let payableReceivableAccountssQuery = this.payableReceivableAccountsModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      payableReceivableAccountssQuery = payableReceivableAccountssQuery.skip(skip).limit(limit);
    }
    
    const payableReceivableAccountss = await payableReceivableAccountssQuery.lean();

    const data = await Promise.all(
      payableReceivableAccountss.map(async (payableReceivableAccounts) => {
        const base = this.transformDocumentToResponse(payableReceivableAccounts);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<PayableReceivableAccounts> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const payableReceivableAccounts = await this.payableReceivableAccountsModel.findOne(query).lean();
    if (!payableReceivableAccounts) return null;
          const transformedpayableReceivableAccounts = this.transformDocumentToResponse(payableReceivableAccounts);
      return this.appendRelations(transformedpayableReceivableAccounts);
      }

  async update(id: string, payableReceivableAccountsDto: UpdatePayableReceivableAccountsDto, workspace: string): Promise<PayableReceivableAccounts> {
    const payableReceivableAccounts = await this.payableReceivableAccountsModel.findOne({ _id: id, workspace });
    
    if (!payableReceivableAccounts) {
      throw new Error(`PayableReceivableAccounts with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...payableReceivableAccountsDto };

    const updatedPayableReceivableAccounts = await this.payableReceivableAccountsModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedPayableReceivableAccounts);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const payableReceivableAccounts = await this.payableReceivableAccountsModel.findOne({ _id: id, workspace });
    
    if (!payableReceivableAccounts) {
      throw new Error(`PayableReceivableAccounts with id ${id} not found in workspace ${workspace}`);
    }

    await this.payableReceivableAccountsModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(payableReceivableAccounts: any): PayableReceivableAccounts {
    const responseData = {
      ...payableReceivableAccounts,
      _id: payableReceivableAccounts._id.toString(),
      createdAt: payableReceivableAccounts.createdAt instanceof Date 
        ? payableReceivableAccounts.createdAt.toISOString() 
        : payableReceivableAccounts.createdAt,
      updatedAt: payableReceivableAccounts.updatedAt instanceof Date 
        ? payableReceivableAccounts.updatedAt.toISOString() 
        : payableReceivableAccounts.updatedAt,
    };

    return new PayableReceivableAccounts(responseData);
  }

  private async appendRelations(entity: PayableReceivableAccounts): Promise<PayableReceivableAccounts> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.payableReceivableAccountsModel.db;

    if (entityData['financialCategoryId']) {
      try {
        const model = connection.model('MongoDBFinancialCategories');
        const relatedDocument = await model.findById(entityData['financialCategoryId']).lean();
        if (relatedDocument) {
          entityData['financialCategory'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação financialCategoryId:`, error);
      }
    }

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
    return new PayableReceivableAccounts(entityData);
  }
}
