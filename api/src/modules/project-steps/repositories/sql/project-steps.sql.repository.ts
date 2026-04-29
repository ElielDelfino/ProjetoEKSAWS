import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ProjectStepsEntity } from "./project-steps.entity";
// import { ProjectsEntity } from "../../../projects/repositories/sql/projects.entity";
// import { ProjectModulesEntity } from "../../../project-modules/repositories/sql/project-modules.entity";
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";
// import { CompaniesEntity } from "../../../companies/repositories/sql/companies.entity";
import { CreateProjectStepsDto, UpdateProjectStepsDto } from "../../dto";
import { ProjectSteps } from "../../models";
import { ProjectStepsRepository } from "../project-steps.repository.interface";

@Injectable()
export class ProjectStepsSQLRepository implements ProjectStepsRepository {
  constructor(
    @InjectRepository(ProjectStepsEntity)
    private projectStepsRepository: Repository<ProjectStepsEntity>
  ) {}

  async create(projectStepsDto: CreateProjectStepsDto, workspace: string, createdBy: string): Promise<ProjectSteps> {
    const projectStepsData = {
      ...projectStepsDto,
      workspace,
      createdBy: projectStepsDto.createdBy || createdBy,
    };
    
    const savedProjectSteps = await this.projectStepsRepository.save(projectStepsData as unknown as ProjectStepsEntity);
    return this.findById(savedProjectSteps.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: ProjectSteps[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.projectStepsRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.projectStepsRepository.metadata;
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
    
    const projectStepss = await this.projectStepsRepository.find(findOptions);

    const data = await Promise.all(
      projectStepss.map(async (projectSteps) => {
        const base = this.transformEntityToResponse(projectSteps);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<ProjectSteps> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const projectSteps = await this.projectStepsRepository.findOne({ 
      where: whereCondition
    });
    if (!projectSteps) return null;
    return this.transformEntityToResponse(projectSteps);
  }

  async update(id: string, projectStepsDto: UpdateProjectStepsDto, workspace: string): Promise<ProjectSteps> {
    const projectSteps = await this.projectStepsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!projectSteps) {
      throw new Error(`ProjectSteps with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...projectStepsDto };

    await this.projectStepsRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const projectSteps = await this.projectStepsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!projectSteps) {
      throw new Error(`ProjectSteps with id ${id} not found in workspace ${workspace}`);
    }

    await this.projectStepsRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(projectSteps: ProjectStepsEntity): ProjectSteps {
    const responseData: any = {
      ...projectSteps,
      _id: projectSteps.id.toString(),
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
    const manager = this.projectStepsRepository.manager;

  /*
    if (entityData['projectId']) {
      try {
        const repository = manager.getRepository(ProjectsEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['projectId'] },
        });
        if (relatedEntity) {
          entityData['project'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação projectId:`, error);
      }
    }
*/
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

    if (Array.isArray(entityData['projectStepsStatuses'])) {
      entityData['projectStepsStatuses'] = await Promise.all(
        (entityData['projectStepsStatuses'] as any[]).map(async (item: any) => {
          const itemData: any = { ...item };
/*
          if (itemData['stepStatusResponsiblePersonId']) {
            try {
              const repository = manager.getRepository(PeopleEntity);
              const relatedEntity = await repository.findOne({
                where: { _id: itemData['stepStatusResponsiblePersonId'] },
              });
              if (relatedEntity) {
                itemData['stepStatusResponsiblePerson'] = relatedEntity;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação projectStepsStatuses.stepStatusResponsiblePersonId:`, error);
            }
          }
*/
/*
          if (itemData['stepStatusResponsibleCompanyId']) {
            try {
              const repository = manager.getRepository(CompaniesEntity);
              const relatedEntity = await repository.findOne({
                where: { _id: itemData['stepStatusResponsibleCompanyId'] },
              });
              if (relatedEntity) {
                itemData['stepStatusResponsibleCompany'] = relatedEntity;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação projectStepsStatuses.stepStatusResponsibleCompanyId:`, error);
            }
          }
*/
          return itemData;
        })
      );
    }

    return new ProjectSteps(entityData);
  }

}
