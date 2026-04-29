import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBProjectForms, ProjectFormsDocument } from "./project-forms.schema";
import { CreateProjectFormsDto, UpdateProjectFormsDto } from "../../dto";
import { ProjectForms } from "../../models";
import { ProjectFormsRepository } from "../project-forms.repository.interface";

@Injectable()
export class ProjectFormsMongoDBRepository implements ProjectFormsRepository {
  constructor(
    @InjectModel(MongoDBProjectForms.name)
    private projectFormsModel: Model<ProjectFormsDocument>
  ) {}

  async create(projectFormsDto: CreateProjectFormsDto, workspace: string, createdBy: string): Promise<ProjectForms> {
    if (projectFormsDto.identifier !== undefined && projectFormsDto.identifier !== null) {
      const existingProjectForms = await this.projectFormsModel.findOne({ 
        identifier: projectFormsDto.identifier, 
        workspace 
      });
      if (existingProjectForms) {
        throw new Error(`identifier must be unique. A record with this identifier already exists.`);
      }
    }
    const projectFormsData = {
      ...projectFormsDto,
      workspace,
      createdBy: projectFormsDto.createdBy || createdBy,
    };
    
    const createdProjectForms = new this.projectFormsModel(projectFormsData);
    const savedProjectForms = await createdProjectForms.save();
    return this.transformDocumentToResponse(savedProjectForms);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: ProjectForms[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.projectFormsModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.projectFormsModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let projectFormssQuery = this.projectFormsModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      projectFormssQuery = projectFormssQuery.skip(skip).limit(limit);
    }
    
    const projectFormss = await projectFormssQuery.lean();

    const data = await Promise.all(
      projectFormss.map(async (projectForms) => {
        const base = this.transformDocumentToResponse(projectForms);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<ProjectForms> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const projectForms = await this.projectFormsModel.findOne(query).lean();
    if (!projectForms) return null;
          return this.transformDocumentToResponse(projectForms);
      }

  async update(id: string, projectFormsDto: UpdateProjectFormsDto, workspace: string): Promise<ProjectForms> {
    const projectForms = await this.projectFormsModel.findOne({ _id: id, workspace });
    
    if (!projectForms) {
      throw new Error(`ProjectForms with id ${id} not found in workspace ${workspace}`);
    }

    if (projectFormsDto.identifier !== undefined && projectFormsDto.identifier !== null) {
      const existingProjectForms = await this.projectFormsModel.findOne({ 
        identifier: projectFormsDto.identifier, 
        workspace,
        _id: { $ne: id }
      });
      if (existingProjectForms) {
        throw new Error(`identifier must be unique. A record with this identifier already exists.`);
      }
    }
    const updateData: any = { ...projectFormsDto };

    const updatedProjectForms = await this.projectFormsModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedProjectForms);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const projectForms = await this.projectFormsModel.findOne({ _id: id, workspace });
    
    if (!projectForms) {
      throw new Error(`ProjectForms with id ${id} not found in workspace ${workspace}`);
    }

    await this.projectFormsModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(projectForms: any): ProjectForms {
    const responseData: any = {
      ...projectForms,
      _id: projectForms._id.toString(),
      createdAt: projectForms.createdAt instanceof Date 
        ? projectForms.createdAt.toISOString() 
        : projectForms.createdAt,
      updatedAt: projectForms.updatedAt instanceof Date 
        ? projectForms.updatedAt.toISOString() 
        : projectForms.updatedAt,
    };
    if (responseData['projectFormsElements'] && Array.isArray(responseData['projectFormsElements'])) {
      responseData['projectFormsElements'] = responseData['projectFormsElements'].map((item: any) => {
        const transformedItem = { ...item };
        if (transformedItem['formElementIsRequired'] !== undefined && transformedItem['formElementIsRequired'] !== null) {
          transformedItem['formElementIsRequired'] = typeof transformedItem['formElementIsRequired'] === 'string' 
            ? transformedItem['formElementIsRequired'] === 'true' || transformedItem['formElementIsRequired'] === '1'
            : Boolean(transformedItem['formElementIsRequired']);
        }
        return transformedItem;
      });
    }

    return new ProjectForms(responseData);
  }

  private async appendRelations(entity: ProjectForms): Promise<ProjectForms> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.projectFormsModel.db;


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new ProjectForms(entityData);
  }
}
