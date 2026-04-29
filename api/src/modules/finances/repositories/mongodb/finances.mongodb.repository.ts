import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBFinances, FinancesDocument } from "./finances.schema";
import { CreateFinancesDto, UpdateFinancesDto } from "../../dto";
import { Finances } from "../../models";
import { FinancesRepository } from "../finances.repository.interface";

@Injectable()
export class FinancesMongoDBRepository implements FinancesRepository {
  constructor(
    @InjectModel(MongoDBFinances.name)
    private financesModel: Model<FinancesDocument>
  ) {}

  async create(financesDto: CreateFinancesDto, workspace: string, createdBy: string): Promise<Finances> {
    const financesData = {
      ...financesDto,
      workspace,
      createdBy: financesDto.createdBy || createdBy,
    };
    
    const createdFinances = new this.financesModel(financesData);
    const savedFinances = await createdFinances.save();
    return this.transformDocumentToResponse(savedFinances);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Finances[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.financesModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.financesModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let financessQuery = this.financesModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      financessQuery = financessQuery.skip(skip).limit(limit);
    }
    
    const financess = await financessQuery.lean();

    const data = await Promise.all(
      financess.map(async (finances) => {
        const base = this.transformDocumentToResponse(finances);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Finances> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const finances = await this.financesModel.findOne(query).lean();
    if (!finances) return null;
          const transformedfinances = this.transformDocumentToResponse(finances);
      return this.appendRelations(transformedfinances);
      }

  async update(id: string, financesDto: UpdateFinancesDto, workspace: string): Promise<Finances> {
    const finances = await this.financesModel.findOne({ _id: id, workspace });
    
    if (!finances) {
      throw new Error(`Finances with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...financesDto };

    const updatedFinances = await this.financesModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedFinances);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const finances = await this.financesModel.findOne({ _id: id, workspace });
    
    if (!finances) {
      throw new Error(`Finances with id ${id} not found in workspace ${workspace}`);
    }

    await this.financesModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(finances: any): Finances {
    const responseData = {
      ...finances,
      _id: finances._id.toString(),
      createdAt: finances.createdAt instanceof Date 
        ? finances.createdAt.toISOString() 
        : finances.createdAt,
      updatedAt: finances.updatedAt instanceof Date 
        ? finances.updatedAt.toISOString() 
        : finances.updatedAt,
    };

    return new Finances(responseData);
  }

  private async appendRelations(entity: Finances): Promise<Finances> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.financesModel.db;

    if (entityData['payableReceivableAccountId']) {
      try {
        const model = connection.model('MongoDBPayableReceivableAccounts');
        const relatedDocument = await model.findById(entityData['payableReceivableAccountId']).lean();
        if (relatedDocument) {
          entityData['payableReceivableAccount'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação payableReceivableAccountId:`, error);
      }
    }

    if (entityData['bankAccountId']) {
      try {
        const model = connection.model('MongoDBBankAccounts');
        const relatedDocument = await model.findById(entityData['bankAccountId']).lean();
        if (relatedDocument) {
          entityData['bankAccount'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação bankAccountId:`, error);
      }
    }


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new Finances(entityData);
  }
}
