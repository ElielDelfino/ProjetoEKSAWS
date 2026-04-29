import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBProjects, ProjectsDocument } from "./projects.schema";
import { CreateProjectsDto, UpdateProjectsDto } from "../../dto";
import { Projects } from "../../models";
import { ProjectsRepository } from "../projects.repository.interface";

@Injectable()
export class ProjectsMongoDBRepository implements ProjectsRepository {
  constructor(
    @InjectModel(MongoDBProjects.name)
    private projectsModel: Model<ProjectsDocument>
  ) {}

  async create(projectsDto: CreateProjectsDto, workspace: string, createdBy: string): Promise<Projects> {
    const projectsData = {
      ...projectsDto,
      workspace,
      createdBy: projectsDto.createdBy || createdBy,
    };
    
    const createdProjects = new this.projectsModel(projectsData);
    const savedProjects = await createdProjects.save();
    return this.transformDocumentToResponse(savedProjects);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Projects[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.projectsModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.projectsModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let projectssQuery = this.projectsModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      projectssQuery = projectssQuery.skip(skip).limit(limit);
    }
    
    const projectss = await projectssQuery.lean();

    const data = await Promise.all(
      projectss.map(async (projects) => {
        const base = this.transformDocumentToResponse(projects);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Projects> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const projects = await this.projectsModel.findOne(query).lean();
    if (!projects) return null;
          const transformedprojects = this.transformDocumentToResponse(projects);
      return this.appendRelations(transformedprojects);
      }

  async update(id: string, projectsDto: UpdateProjectsDto, workspace: string): Promise<Projects> {
    const projects = await this.projectsModel.findOne({ _id: id, workspace });
    
    if (!projects) {
      throw new Error(`Projects with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...projectsDto };

    const updatedProjects = await this.projectsModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedProjects);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const projects = await this.projectsModel.findOne({ _id: id, workspace });
    
    if (!projects) {
      throw new Error(`Projects with id ${id} not found in workspace ${workspace}`);
    }

    await this.projectsModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(projects: any): Projects {
    const responseData: any = {
      ...projects,
      _id: projects._id.toString(),
      createdAt: projects.createdAt instanceof Date 
        ? projects.createdAt.toISOString() 
        : projects.createdAt,
      updatedAt: projects.updatedAt instanceof Date 
        ? projects.updatedAt.toISOString() 
        : projects.updatedAt,
    };

    return new Projects(responseData);
  }

  private async appendRelations(entity: Projects): Promise<Projects> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const connection = this.projectsModel.db;

    if (Array.isArray(entityData['projectsPeople'])) {
      entityData['projectsPeople'] = await Promise.all(
        (entityData['projectsPeople'] as any[]).map(async (item: any) => {
          const itemData: any = { ...item };
          if (itemData['personId']) {
            try {
              const model = connection.model('MongoDBPeople');
              const relatedDocument = await model.findById(itemData['personId']).lean();
              if (relatedDocument) {
                itemData['person'] = relatedDocument;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação projectsPeople.personId:`, error);
            }
          }
          return itemData;
        })
      );
    }

    if (Array.isArray(entityData['projectsCompanies'])) {
      entityData['projectsCompanies'] = await Promise.all(
        (entityData['projectsCompanies'] as any[]).map(async (item: any) => {
          const itemData: any = { ...item };
          if (itemData['companyId']) {
            try {
              const model = connection.model('MongoDBCompanies');
              const relatedDocument = await model.findById(itemData['companyId']).lean();
              if (relatedDocument) {
                itemData['company'] = relatedDocument;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação projectsCompanies.companyId:`, error);
            }
          }
          return itemData;
        })
      );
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


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new Projects(entityData);
  }
}
