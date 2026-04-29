import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBPayrolls, PayrollsDocument } from "./payrolls.schema";
import { CreatePayrollsDto, UpdatePayrollsDto } from "../../dto";
import { Payrolls } from "../../models";
import { PayrollsRepository } from "../payrolls.repository.interface";

@Injectable()
export class PayrollsMongoDBRepository implements PayrollsRepository {
  constructor(
    @InjectModel(MongoDBPayrolls.name)
    private payrollsModel: Model<PayrollsDocument>
  ) {}

  async create(payrollsDto: CreatePayrollsDto, workspace: string, createdBy: string): Promise<Payrolls> {
    const payrollsData = {
      ...payrollsDto,
      workspace,
      createdBy: payrollsDto.createdBy || createdBy,
    };
    
    const createdPayrolls = new this.payrollsModel(payrollsData);
    const savedPayrolls = await createdPayrolls.save();
    return this.transformDocumentToResponse(savedPayrolls);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Payrolls[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.payrollsModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.payrollsModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let payrollssQuery = this.payrollsModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      payrollssQuery = payrollssQuery.skip(skip).limit(limit);
    }
    
    const payrollss = await payrollssQuery.lean();

    const data = await Promise.all(
      payrollss.map(async (payrolls) => {
        const base = this.transformDocumentToResponse(payrolls);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Payrolls> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const payrolls = await this.payrollsModel.findOne(query).lean();
    if (!payrolls) return null;
          const transformedpayrolls = this.transformDocumentToResponse(payrolls);
      return this.appendRelations(transformedpayrolls);
      }

  async update(id: string, payrollsDto: UpdatePayrollsDto, workspace: string): Promise<Payrolls> {
    const payrolls = await this.payrollsModel.findOne({ _id: id, workspace });
    
    if (!payrolls) {
      throw new Error(`Payrolls with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...payrollsDto };

    const updatedPayrolls = await this.payrollsModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedPayrolls);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const payrolls = await this.payrollsModel.findOne({ _id: id, workspace });
    
    if (!payrolls) {
      throw new Error(`Payrolls with id ${id} not found in workspace ${workspace}`);
    }

    await this.payrollsModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(payrolls: any): Payrolls {
    const responseData = {
      ...payrolls,
      _id: payrolls._id.toString(),
      createdAt: payrolls.createdAt instanceof Date 
        ? payrolls.createdAt.toISOString() 
        : payrolls.createdAt,
      updatedAt: payrolls.updatedAt instanceof Date 
        ? payrolls.updatedAt.toISOString() 
        : payrolls.updatedAt,
    };

    return new Payrolls(responseData);
  }

  private async appendRelations(entity: Payrolls): Promise<Payrolls> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.payrollsModel.db;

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


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new Payrolls(entityData);
  }
}
