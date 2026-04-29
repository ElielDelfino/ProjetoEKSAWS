import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBPeople, PeopleDocument } from "./people.schema";
import { CreatePeopleDto, UpdatePeopleDto } from "../../dto";
import { People } from "../../models";
import { PeopleRepository } from "../people.repository.interface";

@Injectable()
export class PeopleMongoDBRepository implements PeopleRepository {
  constructor(
    @InjectModel(MongoDBPeople.name)
    private peopleModel: Model<PeopleDocument>
  ) {}

  async create(peopleDto: CreatePeopleDto, workspace: string, createdBy: string): Promise<People> {
    if (peopleDto.cpf !== undefined && peopleDto.cpf !== null) {
      const existingPeople = await this.peopleModel.findOne({ 
        cpf: peopleDto.cpf, 
        workspace 
      });
      if (existingPeople) {
        throw new Error(`cpf must be unique. A record with this cpf already exists.`);
      }
    }
    if (peopleDto.passport !== undefined && peopleDto.passport !== null) {
      const existingPeople = await this.peopleModel.findOne({ 
        passport: peopleDto.passport, 
        workspace 
      });
      if (existingPeople) {
        throw new Error(`passport must be unique. A record with this passport already exists.`);
      }
    }
    const peopleData = {
      ...peopleDto,
      workspace,
      createdBy: peopleDto.createdBy || createdBy,
    };
    
    const createdPeople = new this.peopleModel(peopleData);
    const savedPeople = await createdPeople.save();
    return this.transformDocumentToResponse(savedPeople);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: People[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.peopleModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.peopleModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let peoplesQuery = this.peopleModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      peoplesQuery = peoplesQuery.skip(skip).limit(limit);
    }
    
    const peoples = await peoplesQuery.lean();

    const data = await Promise.all(
      peoples.map(async (people) => {
        const base = this.transformDocumentToResponse(people);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<People> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const people = await this.peopleModel.findOne(query).lean();
    if (!people) return null;
          return this.transformDocumentToResponse(people);
      }

  async update(id: string, peopleDto: UpdatePeopleDto, workspace: string): Promise<People> {
    const people = await this.peopleModel.findOne({ _id: id, workspace });
    
    if (!people) {
      throw new Error(`People with id ${id} not found in workspace ${workspace}`);
    }

    if (peopleDto.cpf !== undefined && peopleDto.cpf !== null) {
      const existingPeople = await this.peopleModel.findOne({ 
        cpf: peopleDto.cpf, 
        workspace,
        _id: { $ne: id }
      });
      if (existingPeople) {
        throw new Error(`cpf must be unique. A record with this cpf already exists.`);
      }
    }
    if (peopleDto.passport !== undefined && peopleDto.passport !== null) {
      const existingPeople = await this.peopleModel.findOne({ 
        passport: peopleDto.passport, 
        workspace,
        _id: { $ne: id }
      });
      if (existingPeople) {
        throw new Error(`passport must be unique. A record with this passport already exists.`);
      }
    }
    const updateData: any = { ...peopleDto };

    const updatedPeople = await this.peopleModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedPeople);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const people = await this.peopleModel.findOne({ _id: id, workspace });
    
    if (!people) {
      throw new Error(`People with id ${id} not found in workspace ${workspace}`);
    }

    await this.peopleModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(people: any): People {
    const responseData = {
      ...people,
      _id: people._id.toString(),
      createdAt: people.createdAt instanceof Date 
        ? people.createdAt.toISOString() 
        : people.createdAt,
      updatedAt: people.updatedAt instanceof Date 
        ? people.updatedAt.toISOString() 
        : people.updatedAt,
    };

    return new People(responseData);
  }

  private async appendRelations(entity: People): Promise<People> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.peopleModel.db;


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new People(entityData);
  }
}
