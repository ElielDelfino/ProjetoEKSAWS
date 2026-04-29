import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ProjectsEntity } from "./projects.entity";
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";
// import { CompaniesEntity } from "../../../companies/repositories/sql/companies.entity";
// import { ProjectModulesEntity } from "../../../project-modules/repositories/sql/project-modules.entity";
import { CreateProjectsDto, UpdateProjectsDto } from "../../dto";
import { Projects } from "../../models";
import { ProjectsRepository } from "../projects.repository.interface";

@Injectable()
export class ProjectsSQLRepository implements ProjectsRepository {
  constructor(
    @InjectRepository(ProjectsEntity)
    private projectsRepository: Repository<ProjectsEntity>
  ) {}

  async create(projectsDto: CreateProjectsDto, workspace: string, createdBy: string): Promise<Projects> {
    const projectsData = {
      ...projectsDto,
      workspace,
      createdBy: projectsDto.createdBy || createdBy,
    };
    
    const savedProjects = await this.projectsRepository.save(projectsData as unknown as ProjectsEntity);
    return this.findById(savedProjects.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Projects[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.projectsRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.projectsRepository.metadata;
      const fieldExists = metadata.columns.find(column => column.propertyName === sort.field);
      if (fieldExists) {
        orderObject = { [sort.field]: sort.direction.toUpperCase() };
      }
    }
    
    const findOptions: any = { 
      where: whereCondition,
      order: orderObject
    };
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      findOptions.skip = skip;
      findOptions.take = limit;
    }
    
    const projectss = await this.projectsRepository.find(findOptions);

    const data = await Promise.all(
      projectss.map(async (projects) => {
        const base = this.transformEntityToResponse(projects);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Projects> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const projects = await this.projectsRepository.findOne({ 
      where: whereCondition
    });
    if (!projects) return null;
    return this.transformEntityToResponse(projects);
  }

  async update(id: string, projectsDto: UpdateProjectsDto, workspace: string): Promise<Projects> {
    const projects = await this.projectsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!projects) {
      throw new Error(`Projects with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...projectsDto };

    await this.projectsRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const projects = await this.projectsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!projects) {
      throw new Error(`Projects with id ${id} not found in workspace ${workspace}`);
    }

    await this.projectsRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(projects: ProjectsEntity): Projects {
    const responseData: any = {
      ...projects,
      _id: projects.id.toString(),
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
    const manager = this.projectsRepository.manager;

    if (Array.isArray(entityData['projectsPeople'])) {
      entityData['projectsPeople'] = await Promise.all(
        (entityData['projectsPeople'] as any[]).map(async (item: any) => {
          const itemData: any = { ...item };
/*
          if (itemData['personId']) {
            try {
              const repository = manager.getRepository(PeopleEntity);
              const relatedEntity = await repository.findOne({
                where: { _id: itemData['personId'] },
              });
              if (relatedEntity) {
                itemData['person'] = relatedEntity;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação projectsPeople.personId:`, error);
            }
          }
*/
          return itemData;
        })
      );
    }

    if (Array.isArray(entityData['projectsCompanies'])) {
      entityData['projectsCompanies'] = await Promise.all(
        (entityData['projectsCompanies'] as any[]).map(async (item: any) => {
          const itemData: any = { ...item };
/*
          if (itemData['companyId']) {
            try {
              const repository = manager.getRepository(CompaniesEntity);
              const relatedEntity = await repository.findOne({
                where: { _id: itemData['companyId'] },
              });
              if (relatedEntity) {
                itemData['company'] = relatedEntity;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação projectsCompanies.companyId:`, error);
            }
          }
*/
          return itemData;
        })
      );
    }

    if (Array.isArray(entityData['projectsModules'])) {
      entityData['projectsModules'] = await Promise.all(
        (entityData['projectsModules'] as any[]).map(async (item: any) => {
          const itemData: any = { ...item };
/*
          if (itemData['projectModuleId']) {
            try {
              const repository = manager.getRepository(ProjectModulesEntity);
              const relatedEntity = await repository.findOne({
                where: { _id: itemData['projectModuleId'] },
              });
              if (relatedEntity) {
                itemData['projectModule'] = relatedEntity;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação projectsModules.projectModuleId:`, error);
            }
          }
*/
          return itemData;
        })
      );
    }

    return new Projects(entityData);
  }

}
