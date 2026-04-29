import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBStockIns, StockInsDocument } from "./stock-ins.schema";
import { CreateStockInsDto, UpdateStockInsDto } from "../../dto";
import { StockIns } from "../../models";
import { StockInsRepository } from "../stock-ins.repository.interface";

@Injectable()
export class StockInsMongoDBRepository implements StockInsRepository {
  constructor(
    @InjectModel(MongoDBStockIns.name)
    private stockInsModel: Model<StockInsDocument>
  ) {}

  async create(stockInsDto: CreateStockInsDto, workspace: string, createdBy: string): Promise<StockIns> {
    const stockInsData = {
      ...stockInsDto,
      workspace,
      createdBy: stockInsDto.createdBy || createdBy,
    };
    
    const createdStockIns = new this.stockInsModel(stockInsData);
    const savedStockIns = await createdStockIns.save();
    return this.transformDocumentToResponse(savedStockIns);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: StockIns[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.stockInsModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.stockInsModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let stockInssQuery = this.stockInsModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      stockInssQuery = stockInssQuery.skip(skip).limit(limit);
    }
    
    const stockInss = await stockInssQuery.lean();

    const data = await Promise.all(
      stockInss.map(async (stockIns) => {
        const base = this.transformDocumentToResponse(stockIns);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<StockIns> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const stockIns = await this.stockInsModel.findOne(query).lean();
    if (!stockIns) return null;
          const transformedstockIns = this.transformDocumentToResponse(stockIns);
      return this.appendRelations(transformedstockIns);
      }

  async update(id: string, stockInsDto: UpdateStockInsDto, workspace: string): Promise<StockIns> {
    const stockIns = await this.stockInsModel.findOne({ _id: id, workspace });
    
    if (!stockIns) {
      throw new Error(`StockIns with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...stockInsDto };

    const updatedStockIns = await this.stockInsModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedStockIns);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const stockIns = await this.stockInsModel.findOne({ _id: id, workspace });
    
    if (!stockIns) {
      throw new Error(`StockIns with id ${id} not found in workspace ${workspace}`);
    }

    await this.stockInsModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(stockIns: any): StockIns {
    const responseData = {
      ...stockIns,
      _id: stockIns._id.toString(),
      createdAt: stockIns.createdAt instanceof Date 
        ? stockIns.createdAt.toISOString() 
        : stockIns.createdAt,
      updatedAt: stockIns.updatedAt instanceof Date 
        ? stockIns.updatedAt.toISOString() 
        : stockIns.updatedAt,
    };

    return new StockIns(responseData);
  }

  private async appendRelations(entity: StockIns): Promise<StockIns> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.stockInsModel.db;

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

    if (entityData['warehouseLocation']) {
      try {
        const model = connection.model('MongoDBWarehouseLocations');
        const relatedDocument = await model.findById(entityData['warehouseLocation']).lean();
        if (relatedDocument) {
          entityData['warehouseLocationDetail'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação warehouseLocation:`, error);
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
    return new StockIns(entityData);
  }
}
