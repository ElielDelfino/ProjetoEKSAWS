import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBCarts, CartsDocument } from "./carts.schema";
import { CreateCartsDto, UpdateCartsDto } from "../../dto";
import { Carts } from "../../models";
import { CartsRepository } from "../carts.repository.interface";

@Injectable()
export class CartsMongoDBRepository implements CartsRepository {
  constructor(
    @InjectModel(MongoDBCarts.name)
    private cartsModel: Model<CartsDocument>
  ) {}

  async create(cartsDto: CreateCartsDto, workspace: string, createdBy: string): Promise<Carts> {
    const cartsData = {
      ...cartsDto,
      workspace,
      createdBy: cartsDto.createdBy || createdBy,
    };
    
    const createdCarts = new this.cartsModel(cartsData);
    const savedCarts = await createdCarts.save();
    return this.transformDocumentToResponse(savedCarts);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Carts[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.cartsModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.cartsModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let cartssQuery = this.cartsModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      cartssQuery = cartssQuery.skip(skip).limit(limit);
    }
    
    const cartss = await cartssQuery.lean();

    const data = await Promise.all(
      cartss.map(async (carts) => {
        const base = this.transformDocumentToResponse(carts);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Carts> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const carts = await this.cartsModel.findOne(query).lean();
    if (!carts) return null;
          const transformedcarts = this.transformDocumentToResponse(carts);
      return this.appendRelations(transformedcarts);
      }

  async update(id: string, cartsDto: UpdateCartsDto, workspace: string): Promise<Carts> {
    const carts = await this.cartsModel.findOne({ _id: id, workspace });
    
    if (!carts) {
      throw new Error(`Carts with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...cartsDto };

    const updatedCarts = await this.cartsModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedCarts);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const carts = await this.cartsModel.findOne({ _id: id, workspace });
    
    if (!carts) {
      throw new Error(`Carts with id ${id} not found in workspace ${workspace}`);
    }

    await this.cartsModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(carts: any): Carts {
    const responseData: any = {
      ...carts,
      _id: carts._id.toString(),
      createdAt: carts.createdAt instanceof Date 
        ? carts.createdAt.toISOString() 
        : carts.createdAt,
      updatedAt: carts.updatedAt instanceof Date 
        ? carts.updatedAt.toISOString() 
        : carts.updatedAt,
    };

    return new Carts(responseData);
  }

  private async appendRelations(entity: Carts): Promise<Carts> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.cartsModel.db;

    if (entityData['customerId']) {
      try {
        const model = connection.model('MongoDBCustomers');
        const relatedDocument = await model.findById(entityData['customerId']).lean();
        if (relatedDocument) {
          entityData['customer'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação customerId:`, error);
      }
    }

    if (Array.isArray(entityData['cartsProducts'])) {
      entityData['cartsProducts'] = await Promise.all(
        (entityData['cartsProducts'] as any[]).map(async (item: any) => {
          const itemData: any = { ...item };
          if (itemData['productId']) {
            try {
              const model = connection.model('MongoDBProducts');
              const relatedDocument = await model.findById(itemData['productId']).lean();
              if (relatedDocument) {
                itemData['product'] = relatedDocument;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação cartsProducts.productId:`, error);
            }
          }
          return itemData;
        })
      );
    }


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new Carts(entityData);
  }
}
