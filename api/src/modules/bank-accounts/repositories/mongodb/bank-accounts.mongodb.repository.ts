import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBBankAccounts, BankAccountsDocument } from "./bank-accounts.schema";
import { CreateBankAccountsDto, UpdateBankAccountsDto } from "../../dto";
import { BankAccounts } from "../../models";
import { BankAccountsRepository } from "../bank-accounts.repository.interface";

@Injectable()
export class BankAccountsMongoDBRepository implements BankAccountsRepository {
  constructor(
    @InjectModel(MongoDBBankAccounts.name)
    private bankAccountsModel: Model<BankAccountsDocument>
  ) {}

  async create(bankAccountsDto: CreateBankAccountsDto, workspace: string, createdBy: string): Promise<BankAccounts> {
    const bankAccountsData = {
      ...bankAccountsDto,
      workspace,
      createdBy: bankAccountsDto.createdBy || createdBy,
    };
    
    const createdBankAccounts = new this.bankAccountsModel(bankAccountsData);
    const savedBankAccounts = await createdBankAccounts.save();
    return this.transformDocumentToResponse(savedBankAccounts);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: BankAccounts[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.bankAccountsModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.bankAccountsModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let bankAccountssQuery = this.bankAccountsModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      bankAccountssQuery = bankAccountssQuery.skip(skip).limit(limit);
    }
    
    const bankAccountss = await bankAccountssQuery.lean();

    const data = await Promise.all(
      bankAccountss.map(async (bankAccounts) => {
        const base = this.transformDocumentToResponse(bankAccounts);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<BankAccounts> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const bankAccounts = await this.bankAccountsModel.findOne(query).lean();
    if (!bankAccounts) return null;
          return this.transformDocumentToResponse(bankAccounts);
      }

  async update(id: string, bankAccountsDto: UpdateBankAccountsDto, workspace: string): Promise<BankAccounts> {
    const bankAccounts = await this.bankAccountsModel.findOne({ _id: id, workspace });
    
    if (!bankAccounts) {
      throw new Error(`BankAccounts with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...bankAccountsDto };

    const updatedBankAccounts = await this.bankAccountsModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedBankAccounts);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const bankAccounts = await this.bankAccountsModel.findOne({ _id: id, workspace });
    
    if (!bankAccounts) {
      throw new Error(`BankAccounts with id ${id} not found in workspace ${workspace}`);
    }

    await this.bankAccountsModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(bankAccounts: any): BankAccounts {
    const responseData = {
      ...bankAccounts,
      _id: bankAccounts._id.toString(),
      createdAt: bankAccounts.createdAt instanceof Date 
        ? bankAccounts.createdAt.toISOString() 
        : bankAccounts.createdAt,
      updatedAt: bankAccounts.updatedAt instanceof Date 
        ? bankAccounts.updatedAt.toISOString() 
        : bankAccounts.updatedAt,
    };

    return new BankAccounts(responseData);
  }

  private async appendRelations(entity: BankAccounts): Promise<BankAccounts> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.bankAccountsModel.db;


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new BankAccounts(entityData);
  }
}
