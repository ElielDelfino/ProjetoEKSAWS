import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBPersonByAis, PersonByAisDocument } from "./person-by-ais.schema";
import { CreatePersonByAisDto, UpdatePersonByAisDto } from "../../dto";
import { PersonByAis } from "../../models";
import { PersonByAisRepository } from "../person-by-ais.repository.interface";

@Injectable()
export class PersonByAisMongoDBRepository implements PersonByAisRepository {
  constructor(
    @InjectModel(MongoDBPersonByAis.name)
    private personByAisModel: Model<PersonByAisDocument>
  ) {}

  async create(personByAisDto: CreatePersonByAisDto, workspace: string, createdBy: string): Promise<PersonByAis> {
    const personByAisData = {
      ...personByAisDto,
      workspace,
      createdBy: personByAisDto.createdBy || createdBy,
    };
    
    const createdPersonByAis = new this.personByAisModel(personByAisData);
    const savedPersonByAis = await createdPersonByAis.save();
    return this.transformDocumentToResponse(savedPersonByAis);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: PersonByAis[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.personByAisModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.personByAisModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let personByAissQuery = this.personByAisModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      personByAissQuery = personByAissQuery.skip(skip).limit(limit);
    }
    
    const personByAiss = await personByAissQuery.lean();

    const data = await Promise.all(
      personByAiss.map(async (personByAis) => {
        const base = this.transformDocumentToResponse(personByAis);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<PersonByAis> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const personByAis = await this.personByAisModel.findOne(query).lean();
    if (!personByAis) return null;
          return this.transformDocumentToResponse(personByAis);
      }

  async update(id: string, personByAisDto: UpdatePersonByAisDto, workspace: string): Promise<PersonByAis> {
    const personByAis = await this.personByAisModel.findOne({ _id: id, workspace });
    
    if (!personByAis) {
      throw new Error(`PersonByAis with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...personByAisDto };

    const updatedPersonByAis = await this.personByAisModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedPersonByAis);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const personByAis = await this.personByAisModel.findOne({ _id: id, workspace });
    
    if (!personByAis) {
      throw new Error(`PersonByAis with id ${id} not found in workspace ${workspace}`);
    }

    await this.personByAisModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(personByAis: any): PersonByAis {
    const responseData = {
      ...personByAis,
      _id: personByAis._id.toString(),
      createdAt: personByAis.createdAt instanceof Date 
        ? personByAis.createdAt.toISOString() 
        : personByAis.createdAt,
      updatedAt: personByAis.updatedAt instanceof Date 
        ? personByAis.updatedAt.toISOString() 
        : personByAis.updatedAt,
    };

    return new PersonByAis(responseData);
  }

  private async appendRelations(entity: PersonByAis): Promise<PersonByAis> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.personByAisModel.db;


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new PersonByAis(entityData);
  }
}
