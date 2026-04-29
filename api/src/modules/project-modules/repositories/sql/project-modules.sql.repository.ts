import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ProjectModulesEntity } from "./project-modules.entity";
import { CreateProjectModulesDto, UpdateProjectModulesDto } from "../../dto";
import { ProjectModules } from "../../models";
import { ProjectModulesRepository } from "../project-modules.repository.interface";

@Injectable()
export class ProjectModulesSQLRepository implements ProjectModulesRepository {
  constructor(
    @InjectRepository(ProjectModulesEntity)
    private projectModulesRepository: Repository<ProjectModulesEntity>
  ) {}

  async create(projectModulesDto: CreateProjectModulesDto, workspace: string, createdBy: string): Promise<ProjectModules> {
    if (projectModulesDto.title !== undefined && projectModulesDto.title !== null) {
      const existingProjectModules = await this.projectModulesRepository.findOne({ 
        where: { 
          title: projectModulesDto.title, 
          workspace 
        }
      });
      if (existingProjectModules) {
        throw new Error(`title must be unique. A record with this title already exists.`);
      }
    }
    if (projectModulesDto.identifier !== undefined && projectModulesDto.identifier !== null) {
      const existingProjectModules = await this.projectModulesRepository.findOne({ 
        where: { 
          identifier: projectModulesDto.identifier, 
          workspace 
        }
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
    
    const savedProjectModules = await this.projectModulesRepository.save(projectModulesData as unknown as ProjectModulesEntity);
    return this.findById(savedProjectModules.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: ProjectModules[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.projectModulesRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.projectModulesRepository.metadata;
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
    
    const projectModuless = await this.projectModulesRepository.find(findOptions);

    const data = projectModuless.map((projectModules) =>
      this.transformEntityToResponse(projectModules)
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<ProjectModules> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const projectModules = await this.projectModulesRepository.findOne({ 
      where: whereCondition
    });
    if (!projectModules) return null;
    return this.transformEntityToResponse(projectModules);
  }

  async update(id: string, projectModulesDto: UpdateProjectModulesDto, workspace: string): Promise<ProjectModules> {
    const projectModules = await this.projectModulesRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!projectModules) {
      throw new Error(`ProjectModules with id ${id} not found in workspace ${workspace}`);
    }

    if (projectModulesDto.title !== undefined && projectModulesDto.title !== null) {
      const existingProjectModules = await this.projectModulesRepository
        .createQueryBuilder()
        .where('title = :value', { value: projectModulesDto.title })
        .andWhere('workspace = :workspace', { workspace })
        .andWhere('id != :id', { id: parseInt(id) })
        .getOne();
      if (existingProjectModules) {
        throw new Error(`title must be unique. A record with this title already exists.`);
      }
    }
    if (projectModulesDto.identifier !== undefined && projectModulesDto.identifier !== null) {
      const existingProjectModules = await this.projectModulesRepository
        .createQueryBuilder()
        .where('identifier = :value', { value: projectModulesDto.identifier })
        .andWhere('workspace = :workspace', { workspace })
        .andWhere('id != :id', { id: parseInt(id) })
        .getOne();
      if (existingProjectModules) {
        throw new Error(`identifier must be unique. A record with this identifier already exists.`);
      }
    }
    const updateData: any = { ...projectModulesDto };

    await this.projectModulesRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const projectModules = await this.projectModulesRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!projectModules) {
      throw new Error(`ProjectModules with id ${id} not found in workspace ${workspace}`);
    }

    await this.projectModulesRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(projectModules: ProjectModulesEntity): ProjectModules {
    const responseData: any = {
      ...projectModules,
      _id: projectModules.id.toString(),
      createdAt: projectModules.createdAt instanceof Date 
        ? projectModules.createdAt.toISOString() 
        : projectModules.createdAt,
      updatedAt: projectModules.updatedAt instanceof Date 
        ? projectModules.updatedAt.toISOString() 
        : projectModules.updatedAt,
    };

    return new ProjectModules(responseData);
  }

}
