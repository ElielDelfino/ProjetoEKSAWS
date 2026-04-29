import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBProjectModules, ProjectModulesDocument } from "./project-modules.schema";
import { CreateProjectModulesDto, UpdateProjectModulesDto } from "../../dto";
import { ProjectModules } from "../../models";
import { ProjectModulesRepository } from "../project-modules.repository.interface";

@Injectable()
export class ProjectModulesMongoDBRepository implements ProjectModulesRepository {
  constructor(
    @InjectModel(MongoDBProjectModules.name)
    private projectModulesModel: Model<ProjectModulesDocument>
  ) {}

  async create(projectModulesDto: CreateProjectModulesDto, workspace: string, createdBy: string): Promise<ProjectModules> {
    if (projectModulesDto.title !== undefined && projectModulesDto.title !== null) {
      const existingProjectModules = await this.projectModulesModel.findOne({ 
        title: projectModulesDto.title, 
        workspace 
      });
      if (existingProjectModules) {
        throw new Error(`title must be unique. A record with this title already exists.`);
      }
    }
    if (projectModulesDto.identifier !== undefined && projectModulesDto.identifier !== null) {
      const existingProjectModules = await this.projectModulesModel.findOne({ 
        identifier: projectModulesDto.identifier, 
        workspace 
      });
      if (existingProjectModules) {
        throw new Error(`identifier must be unique. A record with this identifier already exists.`);
      }
    }
    const projectModulesData = {
      ...projectModulesDto,
      workspace,
      createdBy: projectModulesDto.createdBy || createdBy,
    };
    
    const createdProjectModules = new this.projectModulesModel(projectModulesData);
    const savedProjectModules = await createdProjectModules.save();
    return this.transformDocumentToResponse(savedProjectModules);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: ProjectModules[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.projectModulesModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.projectModulesModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let projectModulessQuery = this.projectModulesModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      projectModulessQuery = projectModulessQuery.skip(skip).limit(limit);
    }
    
    const projectModuless = await projectModulessQuery.lean();

    const data = await Promise.all(
      projectModuless.map(async (projectModules) => {
        const base = this.transformDocumentToResponse(projectModules);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<ProjectModules> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const projectModules = await this.projectModulesModel.findOne(query).lean();
    if (!projectModules) return null;
          return this.transformDocumentToResponse(projectModules);
      }

  async update(id: string, projectModulesDto: UpdateProjectModulesDto, workspace: string): Promise<ProjectModules> {
    const projectModules = await this.projectModulesModel.findOne({ _id: id, workspace });
    
    if (!projectModules) {
      throw new Error(`ProjectModules with id ${id} not found in workspace ${workspace}`);
    }

    if (projectModulesDto.title !== undefined && projectModulesDto.title !== null) {
      const existingProjectModules = await this.projectModulesModel.findOne({ 
        title: projectModulesDto.title, 
        workspace,
        _id: { $ne: id }
      });
      if (existingProjectModules) {
        throw new Error(`title must be unique. A record with this title already exists.`);
      }
    }
    if (projectModulesDto.identifier !== undefined && projectModulesDto.identifier !== null) {
      const existingProjectModules = await this.projectModulesModel.findOne({ 
        identifier: projectModulesDto.identifier, 
        workspace,
        _id: { $ne: id }
      });
      if (existingProjectModules) {
        throw new Error(`identifier must be unique. A record with this identifier already exists.`);
      }
    }
    const updateData: any = { ...projectModulesDto };

    const updatedProjectModules = await this.projectModulesModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedProjectModules);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const projectModules = await this.projectModulesModel.findOne({ _id: id, workspace });
    
    if (!projectModules) {
      throw new Error(`ProjectModules with id ${id} not found in workspace ${workspace}`);
    }

    await this.projectModulesModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(projectModules: any): ProjectModules {
    const responseData: any = {
      ...projectModules,
      _id: projectModules._id.toString(),
      createdAt: projectModules.createdAt instanceof Date 
        ? projectModules.createdAt.toISOString() 
        : projectModules.createdAt,
      updatedAt: projectModules.updatedAt instanceof Date 
        ? projectModules.updatedAt.toISOString() 
        : projectModules.updatedAt,
    };

    return new ProjectModules(responseData);
  }

  private async appendRelations(entity: ProjectModules): Promise<ProjectModules> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.projectModulesModel.db;


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new ProjectModules(entityData);
  }
}
