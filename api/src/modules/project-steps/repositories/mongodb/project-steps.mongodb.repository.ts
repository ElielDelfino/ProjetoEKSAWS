import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBProjectSteps, ProjectStepsDocument } from "./project-steps.schema";
import { CreateProjectStepsDto, UpdateProjectStepsDto } from "../../dto";
import { ProjectSteps } from "../../models";
import { ProjectStepsRepository } from "../project-steps.repository.interface";

@Injectable()
export class ProjectStepsMongoDBRepository implements ProjectStepsRepository {
  constructor(
    @InjectModel(MongoDBProjectSteps.name)
    private projectStepsModel: Model<ProjectStepsDocument>
  ) {}

  async create(projectStepsDto: CreateProjectStepsDto, workspace: string, createdBy: string): Promise<ProjectSteps> {
    const projectStepsData = {
      ...projectStepsDto,
      workspace,
      createdBy: projectStepsDto.createdBy || createdBy,
    };
    
    const createdProjectSteps = new this.projectStepsModel(projectStepsData);
    const savedProjectSteps = await createdProjectSteps.save();
    return this.transformDocumentToResponse(savedProjectSteps);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: ProjectSteps[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.projectStepsModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.projectStepsModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let projectStepssQuery = this.projectStepsModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      projectStepssQuery = projectStepssQuery.skip(skip).limit(limit);
    }
    
    const projectStepss = await projectStepssQuery.lean();

    const data = await Promise.all(
      projectStepss.map(async (projectSteps) => {
        const base = this.transformDocumentToResponse(projectSteps);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<ProjectSteps> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const projectSteps = await this.projectStepsModel.findOne(query).lean();
    if (!projectSteps) return null;
          const transformedprojectSteps = this.transformDocumentToResponse(projectSteps);
      return this.appendRelations(transformedprojectSteps);
      }

  async update(id: string, projectStepsDto: UpdateProjectStepsDto, workspace: string): Promise<ProjectSteps> {
    const projectSteps = await this.projectStepsModel.findOne({ _id: id, workspace });
    
    if (!projectSteps) {
      throw new Error(`ProjectSteps with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...projectStepsDto };

    const updatedProjectSteps = await this.projectStepsModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedProjectSteps);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const projectSteps = await this.projectStepsModel.findOne({ _id: id, workspace });
    
    if (!projectSteps) {
      throw new Error(`ProjectSteps with id ${id} not found in workspace ${workspace}`);
    }

    await this.projectStepsModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(projectSteps: any): ProjectSteps {
    const responseData: any = {
      ...projectSteps,
      _id: projectSteps._id.toString(),
      createdAt: projectSteps.createdAt instanceof Date 
        ? projectSteps.createdAt.toISOString() 
        : projectSteps.createdAt,
      updatedAt: projectSteps.updatedAt instanceof Date 
        ? projectSteps.updatedAt.toISOString() 
        : projectSteps.updatedAt,
    };

    return new ProjectSteps(responseData);
  }

  private async appendRelations(entity: ProjectSteps): Promise<ProjectSteps> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.projectStepsModel.db;

    if (entityData['projectId']) {
      try {
        const model = connection.model('MongoDBProjects');
        const relatedDocument = await model.findById(entityData['projectId']).lean();
        if (relatedDocument) {
          entityData['project'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação projectId:`, error);
      }
    }

    if (Array.isArray(entityData['projectsModules'])) {
      entityData['projectsModules'] = await Promise.all(
        (entityData['projectsModules'] as any[]).map(async (item: any) => {
          const itemData: any = { ...item };
          if (itemData['projectModuleId']) {
            try {
              const model = connection.model('MongoDBProjectModules');
              const relatedDocument = await model.findById(itemData['projectModuleId']).lean();
              if (relatedDocument) {
                itemData['projectModule'] = relatedDocument;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação projectsModules.projectModuleId:`, error);
            }
          }
          return itemData;
        })
      );
    }

    if (Array.isArray(entityData['projectStepsStatuses'])) {
      entityData['projectStepsStatuses'] = await Promise.all(
        (entityData['projectStepsStatuses'] as any[]).map(async (item: any) => {
          const itemData: any = { ...item };
          if (itemData['stepStatusResponsiblePersonId']) {
            try {
              const model = connection.model('MongoDBPeople');
              const relatedDocument = await model.findById(itemData['stepStatusResponsiblePersonId']).lean();
              if (relatedDocument) {
                itemData['stepStatusResponsiblePerson'] = relatedDocument;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação projectStepsStatuses.stepStatusResponsiblePersonId:`, error);
            }
          }
          if (itemData['stepStatusResponsibleCompanyId']) {
            try {
              const model = connection.model('MongoDBCompanies');
              const relatedDocument = await model.findById(itemData['stepStatusResponsibleCompanyId']).lean();
              if (relatedDocument) {
                itemData['stepStatusResponsibleCompany'] = relatedDocument;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação projectStepsStatuses.stepStatusResponsibleCompanyId:`, error);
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
    return new ProjectSteps(entityData);
  }
}
