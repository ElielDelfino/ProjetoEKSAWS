import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBStockOuts, StockOutsDocument } from "./stock-outs.schema";
import { CreateStockOutsDto, UpdateStockOutsDto } from "../../dto";
import { StockOuts } from "../../models";
import { StockOutsRepository } from "../stock-outs.repository.interface";

@Injectable()
export class StockOutsMongoDBRepository implements StockOutsRepository {
  constructor(
    @InjectModel(MongoDBStockOuts.name)
    private stockOutsModel: Model<StockOutsDocument>
  ) {}

  async create(stockOutsDto: CreateStockOutsDto, workspace: string, createdBy: string): Promise<StockOuts> {
    const stockOutsData = {
      ...stockOutsDto,
      workspace,
      createdBy: stockOutsDto.createdBy || createdBy,
    };
    
    const createdStockOuts = new this.stockOutsModel(stockOutsData);
    const savedStockOuts = await createdStockOuts.save();
    return this.transformDocumentToResponse(savedStockOuts);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: StockOuts[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.stockOutsModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.stockOutsModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let stockOutssQuery = this.stockOutsModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      stockOutssQuery = stockOutssQuery.skip(skip).limit(limit);
    }
    
    const stockOutss = await stockOutssQuery.lean();

    const data = await Promise.all(
      stockOutss.map(async (stockOuts) => {
        const base = this.transformDocumentToResponse(stockOuts);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<StockOuts> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const stockOuts = await this.stockOutsModel.findOne(query).lean();
    if (!stockOuts) return null;
          const transformedstockOuts = this.transformDocumentToResponse(stockOuts);
      return this.appendRelations(transformedstockOuts);
      }

  async update(id: string, stockOutsDto: UpdateStockOutsDto, workspace: string): Promise<StockOuts> {
    const stockOuts = await this.stockOutsModel.findOne({ _id: id, workspace });
    
    if (!stockOuts) {
      throw new Error(`StockOuts with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...stockOutsDto };

    const updatedStockOuts = await this.stockOutsModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedStockOuts);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const stockOuts = await this.stockOutsModel.findOne({ _id: id, workspace });
    
    if (!stockOuts) {
      throw new Error(`StockOuts with id ${id} not found in workspace ${workspace}`);
    }

    await this.stockOutsModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(stockOuts: any): StockOuts {
    const responseData = {
      ...stockOuts,
      _id: stockOuts._id.toString(),
      createdAt: stockOuts.createdAt instanceof Date 
        ? stockOuts.createdAt.toISOString() 
        : stockOuts.createdAt,
      updatedAt: stockOuts.updatedAt instanceof Date 
        ? stockOuts.updatedAt.toISOString() 
        : stockOuts.updatedAt,
    };

    return new StockOuts(responseData);
  }

  private async appendRelations(entity: StockOuts): Promise<StockOuts> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.stockOutsModel.db;

    if (entityData['productId']) {
      try {
        const model = connection.model('MongoDBProducts');
        const relatedDocument = await model.findById(entityData['productId']).lean();
        if (relatedDocument) {
          entityData['product'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação productId:`, error);
      }
    }

    if (entityData['serialNumberId']) {
      try {
        const model = connection.model('MongoDBStockIns');
        const relatedDocument = await model.findById(entityData['serialNumberId']).lean();
        if (relatedDocument) {
          entityData['serialNumber'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação serialNumberId:`, error);
      }
    }

    if (entityData['responsibleId']) {
      try {
        const model = connection.model('MongoDBPeople');
        const relatedDocument = await model.findById(entityData['responsibleId']).lean();
        if (relatedDocument) {
          entityData['responsible'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação responsibleId:`, error);
      }
    }


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new StockOuts(entityData);
  }
}
