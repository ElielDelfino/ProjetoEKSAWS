import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBProjectLists, ProjectListsDocument } from "./project-lists.schema";
import { CreateProjectListsDto, UpdateProjectListsDto } from "../../dto";
import { ProjectLists } from "../../models";
import { ProjectListsRepository } from "../project-lists.repository.interface";

@Injectable()
export class ProjectListsMongoDBRepository implements ProjectListsRepository {
  constructor(
    @InjectModel(MongoDBProjectLists.name)
    private projectListsModel: Model<ProjectListsDocument>
  ) {}

  async create(projectListsDto: CreateProjectListsDto, workspace: string, createdBy: string): Promise<ProjectLists> {
    if (projectListsDto.identifier !== undefined && projectListsDto.identifier !== null) {
      const existingProjectLists = await this.projectListsModel.findOne({ 
        identifier: projectListsDto.identifier, 
        workspace 
      });
      if (existingProjectLists) {
        throw new Error(`identifier must be unique. A record with this identifier already exists.`);
      }
    }
    const projectListsData = {
      ...projectListsDto,
      workspace,
      createdBy: projectListsDto.createdBy || createdBy,
    };
    
    const createdProjectLists = new this.projectListsModel(projectListsData);
    const savedProjectLists = await createdProjectLists.save();
    return this.transformDocumentToResponse(savedProjectLists);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: ProjectLists[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.projectListsModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.projectListsModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let projectListssQuery = this.projectListsModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      projectListssQuery = projectListssQuery.skip(skip).limit(limit);
    }
    
    const projectListss = await projectListssQuery.lean();

    const data = await Promise.all(
      projectListss.map(async (projectLists) => {
        const base = this.transformDocumentToResponse(projectLists);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<ProjectLists> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const projectLists = await this.projectListsModel.findOne(query).lean();
    if (!projectLists) return null;
          return this.transformDocumentToResponse(projectLists);
      }

  async update(id: string, projectListsDto: UpdateProjectListsDto, workspace: string): Promise<ProjectLists> {
    const projectLists = await this.projectListsModel.findOne({ _id: id, workspace });
    
    if (!projectLists) {
      throw new Error(`ProjectLists with id ${id} not found in workspace ${workspace}`);
    }

    if (projectListsDto.identifier !== undefined && projectListsDto.identifier !== null) {
      const existingProjectLists = await this.projectListsModel.findOne({ 
        identifier: projectListsDto.identifier, 
        workspace,
        _id: { $ne: id }
      });
      if (existingProjectLists) {
        throw new Error(`identifier must be unique. A record with this identifier already exists.`);
      }
    }
    const updateData: any = { ...projectListsDto };

    const updatedProjectLists = await this.projectListsModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedProjectLists);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const projectLists = await this.projectListsModel.findOne({ _id: id, workspace });
    
    if (!projectLists) {
      throw new Error(`ProjectLists with id ${id} not found in workspace ${workspace}`);
    }

    await this.projectListsModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(projectLists: any): ProjectLists {
    const responseData: any = {
      ...projectLists,
      _id: projectLists._id.toString(),
      createdAt: projectLists.createdAt instanceof Date 
        ? projectLists.createdAt.toISOString() 
        : projectLists.createdAt,
      updatedAt: projectLists.updatedAt instanceof Date 
        ? projectLists.updatedAt.toISOString() 
        : projectLists.updatedAt,
    };
    if (responseData['listElements'] && Array.isArray(responseData['listElements'])) {
      responseData['listElements'] = responseData['listElements'].map((item: any) => {
        const transformedItem = { ...item };
        if (transformedItem['listElementIsHtml'] !== undefined && transformedItem['listElementIsHtml'] !== null) {
          transformedItem['listElementIsHtml'] = typeof transformedItem['listElementIsHtml'] === 'string' 
            ? transformedItem['listElementIsHtml'] === 'true' || transformedItem['listElementIsHtml'] === '1'
            : Boolean(transformedItem['listElementIsHtml']);
        }
        if (transformedItem['listElementIsLink'] !== undefined && transformedItem['listElementIsLink'] !== null) {
          transformedItem['listElementIsLink'] = typeof transformedItem['listElementIsLink'] === 'string' 
            ? transformedItem['listElementIsLink'] === 'true' || transformedItem['listElementIsLink'] === '1'
            : Boolean(transformedItem['listElementIsLink']);
        }
        if (transformedItem['listElementIsTimestamp'] !== undefined && transformedItem['listElementIsTimestamp'] !== null) {
          transformedItem['listElementIsTimestamp'] = typeof transformedItem['listElementIsTimestamp'] === 'string' 
            ? transformedItem['listElementIsTimestamp'] === 'true' || transformedItem['listElementIsTimestamp'] === '1'
            : Boolean(transformedItem['listElementIsTimestamp']);
        }
        if (transformedItem['listElementIsMultiple'] !== undefined && transformedItem['listElementIsMultiple'] !== null) {
          transformedItem['listElementIsMultiple'] = typeof transformedItem['listElementIsMultiple'] === 'string' 
            ? transformedItem['listElementIsMultiple'] === 'true' || transformedItem['listElementIsMultiple'] === '1'
            : Boolean(transformedItem['listElementIsMultiple']);
        }
        if (transformedItem['listElementIsExpansible'] !== undefined && transformedItem['listElementIsExpansible'] !== null) {
          transformedItem['listElementIsExpansible'] = typeof transformedItem['listElementIsExpansible'] === 'string' 
            ? transformedItem['listElementIsExpansible'] === 'true' || transformedItem['listElementIsExpansible'] === '1'
            : Boolean(transformedItem['listElementIsExpansible']);
        }
        if (transformedItem['listElementCallToActionUsePropertyAsQuery'] !== undefined && transformedItem['listElementCallToActionUsePropertyAsQuery'] !== null) {
          transformedItem['listElementCallToActionUsePropertyAsQuery'] = typeof transformedItem['listElementCallToActionUsePropertyAsQuery'] === 'string' 
            ? transformedItem['listElementCallToActionUsePropertyAsQuery'] === 'true' || transformedItem['listElementCallToActionUsePropertyAsQuery'] === '1'
            : Boolean(transformedItem['listElementCallToActionUsePropertyAsQuery']);
        }
        return transformedItem;
      });
    }

    return new ProjectLists(responseData);
  }

  private async appendRelations(entity: ProjectLists): Promise<ProjectLists> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.projectListsModel.db;


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new ProjectLists(entityData);
  }
}
