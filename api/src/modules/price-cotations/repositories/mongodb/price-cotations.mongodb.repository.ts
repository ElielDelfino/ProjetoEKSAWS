import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBPriceCotations, PriceCotationsDocument } from "./price-cotations.schema";
import { CreatePriceCotationsDto, UpdatePriceCotationsDto } from "../../dto";
import { PriceCotations } from "../../models";
import { PriceCotationsRepository } from "../price-cotations.repository.interface";

@Injectable()
export class PriceCotationsMongoDBRepository implements PriceCotationsRepository {
  constructor(
    @InjectModel(MongoDBPriceCotations.name)
    private priceCotationsModel: Model<PriceCotationsDocument>
  ) {}

  async create(priceCotationsDto: CreatePriceCotationsDto, workspace: string, createdBy: string): Promise<PriceCotations> {
    const priceCotationsData = {
      ...priceCotationsDto,
      workspace,
      createdBy: priceCotationsDto.createdBy || createdBy,
    };
    
    const createdPriceCotations = new this.priceCotationsModel(priceCotationsData);
    const savedPriceCotations = await createdPriceCotations.save();
    return this.transformDocumentToResponse(savedPriceCotations);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: PriceCotations[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.priceCotationsModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.priceCotationsModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let priceCotationssQuery = this.priceCotationsModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      priceCotationssQuery = priceCotationssQuery.skip(skip).limit(limit);
    }
    
    const priceCotationss = await priceCotationssQuery.lean();

    const data = await Promise.all(
      priceCotationss.map(async (priceCotations) => {
        const base = this.transformDocumentToResponse(priceCotations);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<PriceCotations> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const priceCotations = await this.priceCotationsModel.findOne(query).lean();
    if (!priceCotations) return null;
          const transformedpriceCotations = this.transformDocumentToResponse(priceCotations);
      return this.appendRelations(transformedpriceCotations);
      }

  async update(id: string, priceCotationsDto: UpdatePriceCotationsDto, workspace: string): Promise<PriceCotations> {
    const priceCotations = await this.priceCotationsModel.findOne({ _id: id, workspace });
    
    if (!priceCotations) {
      throw new Error(`PriceCotations with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...priceCotationsDto };

    const updatedPriceCotations = await this.priceCotationsModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedPriceCotations);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const priceCotations = await this.priceCotationsModel.findOne({ _id: id, workspace });
    
    if (!priceCotations) {
      throw new Error(`PriceCotations with id ${id} not found in workspace ${workspace}`);
    }

    await this.priceCotationsModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(priceCotations: any): PriceCotations {
    const responseData: any = {
      ...priceCotations,
      _id: priceCotations._id.toString(),
      createdAt: priceCotations.createdAt instanceof Date 
        ? priceCotations.createdAt.toISOString() 
        : priceCotations.createdAt,
      updatedAt: priceCotations.updatedAt instanceof Date 
        ? priceCotations.updatedAt.toISOString() 
        : priceCotations.updatedAt,
    };

    return new PriceCotations(responseData);
  }

  private async appendRelations(entity: PriceCotations): Promise<PriceCotations> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.priceCotationsModel.db;

    if (entityData['supplierId']) {
      try {
        const model = connection.model('MongoDBSuppliers');
        const rawValue = entityData['supplierId'];
        const ids = Array.isArray(rawValue) ? rawValue.filter(Boolean) : [rawValue].filter(Boolean);
        if (ids.length > 0) {
          const relatedDocuments = await model.find({ _id: { $in: ids } }).lean();
          entityData['supplier'] = relatedDocuments;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação supplierId:`, error);
      }
    }

    if (Array.isArray(entityData['priceCotationsProductCotations'])) {
      entityData['priceCotationsProductCotations'] = await Promise.all(
        (entityData['priceCotationsProductCotations'] as any[]).map(async (item: any) => {
          const itemData: any = { ...item };
          if (itemData['productId']) {
            try {
              const model = connection.model('MongoDBProducts');
              const relatedDocument = await model.findById(itemData['productId']).lean();
              if (relatedDocument) {
                itemData['product'] = relatedDocument;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação priceCotationsProductCotations.productId:`, error);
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
    return new PriceCotations(entityData);
  }
}
