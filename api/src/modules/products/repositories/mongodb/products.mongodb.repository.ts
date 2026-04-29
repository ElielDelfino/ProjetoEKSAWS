import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBProducts, ProductsDocument } from "./products.schema";
import { CreateProductsDto, UpdateProductsDto } from "../../dto";
import { Products } from "../../models";
import { ProductsRepository } from "../products.repository.interface";

@Injectable()
export class ProductsMongoDBRepository implements ProductsRepository {
  constructor(
    @InjectModel(MongoDBProducts.name)
    private productsModel: Model<ProductsDocument>
  ) {}

  async create(productsDto: CreateProductsDto, workspace: string, createdBy: string): Promise<Products> {
    const productsData = {
      ...productsDto,
      workspace,
      createdBy: productsDto.createdBy || createdBy,
    };
    
    const createdProducts = new this.productsModel(productsData);
    const savedProducts = await createdProducts.save();
    return this.transformDocumentToResponse(savedProducts);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Products[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.productsModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.productsModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let productssQuery = this.productsModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      productssQuery = productssQuery.skip(skip).limit(limit);
    }
    
    const productss = await productssQuery.lean();

    const data = await Promise.all(
      productss.map(async (products) => {
        const base = this.transformDocumentToResponse(products);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Products> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const products = await this.productsModel.findOne(query).lean();
    if (!products) return null;
          const transformedproducts = this.transformDocumentToResponse(products);
      return this.appendRelations(transformedproducts);
      }

  async update(id: string, productsDto: UpdateProductsDto, workspace: string): Promise<Products> {
    const products = await this.productsModel.findOne({ _id: id, workspace });
    
    if (!products) {
      throw new Error(`Products with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...productsDto };

    const updatedProducts = await this.productsModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedProducts);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const products = await this.productsModel.findOne({ _id: id, workspace });
    
    if (!products) {
      throw new Error(`Products with id ${id} not found in workspace ${workspace}`);
    }

    await this.productsModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(products: any): Products {
    const responseData: any = {
      ...products,
      _id: products._id.toString(),
      createdAt: products.createdAt instanceof Date 
        ? products.createdAt.toISOString() 
        : products.createdAt,
      updatedAt: products.updatedAt instanceof Date 
        ? products.updatedAt.toISOString() 
        : products.updatedAt,
    };

    return new Products(responseData);
  }

  private async appendRelations(entity: Products): Promise<Products> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.productsModel.db;

    if (entityData['ncmSectionId']) {
      try {
        const model = connection.model('MongoDBNcmSection');
        const relatedDocument = await model.findById(entityData['ncmSectionId']).lean();
        if (relatedDocument) {
          entityData['ncmSection'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação ncmSectionId:`, error);
      }
    }

    if (entityData['ncmPositionId']) {
      try {
        const model = connection.model('MongoDBNcmPosition');
        const relatedDocument = await model.findById(entityData['ncmPositionId']).lean();
        if (relatedDocument) {
          entityData['ncmPosition'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação ncmPositionId:`, error);
      }
    }

    if (entityData['ncmSubPositionId']) {
      try {
        const model = connection.model('MongoDBNcmSubPosition');
        const relatedDocument = await model.findById(entityData['ncmSubPositionId']).lean();
        if (relatedDocument) {
          entityData['ncmSubPosition'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação ncmSubPositionId:`, error);
      }
    }

    if (entityData['ncmItemId']) {
      try {
        const model = connection.model('MongoDBNcmItem');
        const relatedDocument = await model.findById(entityData['ncmItemId']).lean();
        if (relatedDocument) {
          entityData['ncmItem'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação ncmItemId:`, error);
      }
    }

    if (entityData['ncmSubItemId']) {
      try {
        const model = connection.model('MongoDBNcmSubItem');
        const relatedDocument = await model.findById(entityData['ncmSubItemId']).lean();
        if (relatedDocument) {
          entityData['ncmSubItem'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação ncmSubItemId:`, error);
      }
    }

    if (entityData['companyId']) {
      try {
        const model = connection.model('MongoDBCompany');
        const relatedDocument = await model.findById(entityData['companyId']).lean();
        if (relatedDocument) {
          entityData['company'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação companyId:`, error);
      }
    }

    if (entityData['productsTags']) {
      try {
        const model = connection.model('MongoDBTags');
        const rawValue = entityData['productsTags'];
        const ids = Array.isArray(rawValue) ? rawValue.filter(Boolean) : [rawValue].filter(Boolean);
        if (ids.length > 0) {
          const relatedDocuments = await model.find({ _id: { $in: ids } }).lean();
          entityData['productsTagsData'] = relatedDocuments;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação productsTags:`, error);
      }
    }

    if (Array.isArray(entityData['productsInputs'])) {
      entityData['productsInputs'] = await Promise.all(
        (entityData['productsInputs'] as any[]).map(async (item: any) => {
          const itemData: any = { ...item };
          if (itemData['productInputId']) {
            try {
              const model = connection.model('MongoDBProducts');
              const relatedDocument = await model.findById(itemData['productInputId']).lean();
              if (relatedDocument) {
                itemData['productInput'] = relatedDocument;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação productsInputs.productInputId:`, error);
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
    return new Products(entityData);
  }
}
