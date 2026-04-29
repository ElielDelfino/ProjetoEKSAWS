import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBProductRentals, ProductRentalsDocument } from "./product-rentals.schema";
import { CreateProductRentalsDto, UpdateProductRentalsDto } from "../../dto";
import { ProductRentals } from "../../models";
import { ProductRentalsRepository } from "../product-rentals.repository.interface";

@Injectable()
export class ProductRentalsMongoDBRepository implements ProductRentalsRepository {
  constructor(
    @InjectModel(MongoDBProductRentals.name)
    private productRentalsModel: Model<ProductRentalsDocument>
  ) {}

  async create(productRentalsDto: CreateProductRentalsDto, workspace: string, createdBy: string): Promise<ProductRentals> {
    const productRentalsData = {
      ...productRentalsDto,
      workspace,
      createdBy: productRentalsDto.createdBy || createdBy,
    };
    
    const createdProductRentals = new this.productRentalsModel(productRentalsData);
    const savedProductRentals = await createdProductRentals.save();
    return this.transformDocumentToResponse(savedProductRentals);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: ProductRentals[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.productRentalsModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.productRentalsModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let productRentalssQuery = this.productRentalsModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      productRentalssQuery = productRentalssQuery.skip(skip).limit(limit);
    }
    
    const productRentalss = await productRentalssQuery.lean();

    const data = await Promise.all(
      productRentalss.map(async (productRentals) => {
        const base = this.transformDocumentToResponse(productRentals);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<ProductRentals> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const productRentals = await this.productRentalsModel.findOne(query).lean();
    if (!productRentals) return null;
          const transformedproductRentals = this.transformDocumentToResponse(productRentals);
      return this.appendRelations(transformedproductRentals);
      }

  async update(id: string, productRentalsDto: UpdateProductRentalsDto, workspace: string): Promise<ProductRentals> {
    const productRentals = await this.productRentalsModel.findOne({ _id: id, workspace });
    
    if (!productRentals) {
      throw new Error(`ProductRentals with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...productRentalsDto };

    const updatedProductRentals = await this.productRentalsModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedProductRentals);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const productRentals = await this.productRentalsModel.findOne({ _id: id, workspace });
    
    if (!productRentals) {
      throw new Error(`ProductRentals with id ${id} not found in workspace ${workspace}`);
    }

    await this.productRentalsModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(productRentals: any): ProductRentals {
    const responseData: any = {
      ...productRentals,
      _id: productRentals._id.toString(),
      createdAt: productRentals.createdAt instanceof Date 
        ? productRentals.createdAt.toISOString() 
        : productRentals.createdAt,
      updatedAt: productRentals.updatedAt instanceof Date 
        ? productRentals.updatedAt.toISOString() 
        : productRentals.updatedAt,
    };

    return new ProductRentals(responseData);
  }

  private async appendRelations(entity: ProductRentals): Promise<ProductRentals> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.productRentalsModel.db;

    if (entityData['customerPersonId']) {
      try {
        const model = connection.model('MongoDBPeople');
        const relatedDocument = await model.findById(entityData['customerPersonId']).lean();
        if (relatedDocument) {
          entityData['customerPerson'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação customerPersonId:`, error);
      }
    }

    if (entityData['customerCompanyId']) {
      try {
        const model = connection.model('MongoDBCompanies');
        const relatedDocument = await model.findById(entityData['customerCompanyId']).lean();
        if (relatedDocument) {
          entityData['customerCompany'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação customerCompanyId:`, error);
      }
    }

    if (entityData['responsibleId']) {
      try {
        const model = connection.model('MongoDBProfiles');
        const relatedDocument = await model.findById(entityData['responsibleId']).lean();
        if (relatedDocument) {
          entityData['responsible'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação responsibleId:`, error);
      }
    }

    if (Array.isArray(entityData['productsWithSerialNumber'])) {
      entityData['productsWithSerialNumber'] = await Promise.all(
        (entityData['productsWithSerialNumber'] as any[]).map(async (item: any) => {
          const itemData: any = { ...item };
          if (itemData['productWithSerialNumberId']) {
            try {
              const model = connection.model('MongoDBStockIns');
              const relatedDocument = await model.findById(itemData['productWithSerialNumberId']).lean();
              if (relatedDocument) {
                itemData['productWithSerialNumber'] = relatedDocument;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação productsWithSerialNumber.productWithSerialNumberId:`, error);
            }
          }
          return itemData;
        })
      );
    }

    if (Array.isArray(entityData['products'])) {
      entityData['products'] = await Promise.all(
        (entityData['products'] as any[]).map(async (item: any) => {
          const itemData: any = { ...item };
          if (itemData['productId']) {
            try {
              const model = connection.model('MongoDBProductRentalSettings');
              const relatedDocument = await model.findById(itemData['productId']).lean();
              if (relatedDocument) {
                itemData['product'] = relatedDocument;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação products.productId:`, error);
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
    return new ProductRentals(entityData);
  }
}
