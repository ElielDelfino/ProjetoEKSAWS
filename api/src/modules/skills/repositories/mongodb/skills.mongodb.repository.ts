import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBSkills, SkillsDocument } from "./skills.schema";
import { CreateSkillsDto, UpdateSkillsDto } from "../../dto";
import { Skills } from "../../models";
import { SkillsRepository } from "../skills.repository.interface";

@Injectable()
export class SkillsMongoDBRepository implements SkillsRepository {
  constructor(
    @InjectModel(MongoDBSkills.name)
    private skillsModel: Model<SkillsDocument>
  ) {}

  async create(skillsDto: CreateSkillsDto, workspace: string, createdBy: string): Promise<Skills> {
    const skillsData = {
      ...skillsDto,
      workspace,
      createdBy: skillsDto.createdBy || createdBy,
    };
    
    const createdSkills = new this.skillsModel(skillsData);
    const savedSkills = await createdSkills.save();
    return this.transformDocumentToResponse(savedSkills);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Skills[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.skillsModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.skillsModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let skillssQuery = this.skillsModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      skillssQuery = skillssQuery.skip(skip).limit(limit);
    }
    
    const skillss = await skillssQuery.lean();

    const data = await Promise.all(
      skillss.map(async (skills) => {
        const base = this.transformDocumentToResponse(skills);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Skills> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const skills = await this.skillsModel.findOne(query).lean();
    if (!skills) return null;
          return this.transformDocumentToResponse(skills);
      }

  async update(id: string, skillsDto: UpdateSkillsDto, workspace: string): Promise<Skills> {
    const skills = await this.skillsModel.findOne({ _id: id, workspace });
    
    if (!skills) {
      throw new Error(`Skills with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...skillsDto };

    const updatedSkills = await this.skillsModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedSkills);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const skills = await this.skillsModel.findOne({ _id: id, workspace });
    
    if (!skills) {
      throw new Error(`Skills with id ${id} not found in workspace ${workspace}`);
    }

    await this.skillsModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(skills: any): Skills {
    const responseData = {
      ...skills,
      _id: skills._id.toString(),
      createdAt: skills.createdAt instanceof Date 
        ? skills.createdAt.toISOString() 
        : skills.createdAt,
      updatedAt: skills.updatedAt instanceof Date 
        ? skills.updatedAt.toISOString() 
        : skills.updatedAt,
    };

    return new Skills(responseData);
  }

  private async appendRelations(entity: Skills): Promise<Skills> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.skillsModel.db;


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new Skills(entityData);
  }
}
