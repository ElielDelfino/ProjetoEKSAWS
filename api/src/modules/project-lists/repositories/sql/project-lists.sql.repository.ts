import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ProjectListsEntity } from "./project-lists.entity";
import { CreateProjectListsDto, UpdateProjectListsDto } from "../../dto";
import { ProjectLists } from "../../models";
import { ProjectListsRepository } from "../project-lists.repository.interface";

@Injectable()
export class ProjectListsSQLRepository implements ProjectListsRepository {
  constructor(
    @InjectRepository(ProjectListsEntity)
    private projectListsRepository: Repository<ProjectListsEntity>
  ) {}

  async create(projectListsDto: CreateProjectListsDto, workspace: string, createdBy: string): Promise<ProjectLists> {
    if (projectListsDto.identifier !== undefined && projectListsDto.identifier !== null) {
      const existingProjectLists = await this.projectListsRepository.findOne({ 
        where: { 
          identifier: projectListsDto.identifier, 
          workspace 
        }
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
    
    const savedProjectLists = await this.projectListsRepository.save(projectListsData as unknown as ProjectListsEntity);
    return this.findById(savedProjectLists.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: ProjectLists[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.projectListsRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.projectListsRepository.metadata;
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
    
    const projectListss = await this.projectListsRepository.find(findOptions);

    const data = projectListss.map((projectLists) =>
      this.transformEntityToResponse(projectLists)
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<ProjectLists> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const projectLists = await this.projectListsRepository.findOne({ 
      where: whereCondition
    });
    if (!projectLists) return null;
    return this.transformEntityToResponse(projectLists);
  }

  async update(id: string, projectListsDto: UpdateProjectListsDto, workspace: string): Promise<ProjectLists> {
    const projectLists = await this.projectListsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!projectLists) {
      throw new Error(`ProjectLists with id ${id} not found in workspace ${workspace}`);
    }

    if (projectListsDto.identifier !== undefined && projectListsDto.identifier !== null) {
      const existingProjectLists = await this.projectListsRepository
        .createQueryBuilder()
        .where('identifier = :value', { value: projectListsDto.identifier })
        .andWhere('workspace = :workspace', { workspace })
        .andWhere('id != :id', { id: parseInt(id) })
        .getOne();
      if (existingProjectLists) {
        throw new Error(`identifier must be unique. A record with this identifier already exists.`);
      }
    }
    const updateData: any = { ...projectListsDto };

    await this.projectListsRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const projectLists = await this.projectListsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!projectLists) {
      throw new Error(`ProjectLists with id ${id} not found in workspace ${workspace}`);
    }

    await this.projectListsRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(projectLists: ProjectListsEntity): ProjectLists {
    const responseData: any = {
      ...projectLists,
      _id: projectLists.id.toString(),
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

}
