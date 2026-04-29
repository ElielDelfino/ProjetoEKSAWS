import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ProjectFormsEntity } from "./project-forms.entity";
import { CreateProjectFormsDto, UpdateProjectFormsDto } from "../../dto";
import { ProjectForms } from "../../models";
import { ProjectFormsRepository } from "../project-forms.repository.interface";

@Injectable()
export class ProjectFormsSQLRepository implements ProjectFormsRepository {
  constructor(
    @InjectRepository(ProjectFormsEntity)
    private projectFormsRepository: Repository<ProjectFormsEntity>
  ) {}

  async create(projectFormsDto: CreateProjectFormsDto, workspace: string, createdBy: string): Promise<ProjectForms> {
    if (projectFormsDto.identifier !== undefined && projectFormsDto.identifier !== null) {
      const existingProjectForms = await this.projectFormsRepository.findOne({ 
        where: { 
          identifier: projectFormsDto.identifier, 
          workspace 
        }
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
    
    const savedProjectForms = await this.projectFormsRepository.save(projectFormsData as unknown as ProjectFormsEntity);
    return this.findById(savedProjectForms.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: ProjectForms[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.projectFormsRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.projectFormsRepository.metadata;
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
    
    const projectFormss = await this.projectFormsRepository.find(findOptions);

    const data = projectFormss.map((projectForms) =>
      this.transformEntityToResponse(projectForms)
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<ProjectForms> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const projectForms = await this.projectFormsRepository.findOne({ 
      where: whereCondition
    });
    if (!projectForms) return null;
    return this.transformEntityToResponse(projectForms);
  }

  async update(id: string, projectFormsDto: UpdateProjectFormsDto, workspace: string): Promise<ProjectForms> {
    const projectForms = await this.projectFormsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!projectForms) {
      throw new Error(`ProjectForms with id ${id} not found in workspace ${workspace}`);
    }

    if (projectFormsDto.identifier !== undefined && projectFormsDto.identifier !== null) {
      const existingProjectForms = await this.projectFormsRepository
        .createQueryBuilder()
        .where('identifier = :value', { value: projectFormsDto.identifier })
        .andWhere('workspace = :workspace', { workspace })
        .andWhere('id != :id', { id: parseInt(id) })
        .getOne();
      if (existingProjectForms) {
        throw new Error(`identifier must be unique. A record with this identifier already exists.`);
      }
    }
    const updateData: any = { ...projectFormsDto };

    await this.projectFormsRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const projectForms = await this.projectFormsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!projectForms) {
      throw new Error(`ProjectForms with id ${id} not found in workspace ${workspace}`);
    }

    await this.projectFormsRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(projectForms: ProjectFormsEntity): ProjectForms {
    const responseData: any = {
      ...projectForms,
      _id: projectForms.id.toString(),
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

}
