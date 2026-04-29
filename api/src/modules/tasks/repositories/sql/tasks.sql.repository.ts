import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { TasksEntity } from "./tasks.entity";
// import { ProjectsEntity } from "../../../projects/repositories/sql/projects.entity";
// import { ProfilesEntity } from "../../../profiles/repositories/sql/profiles.entity";
import { CreateTasksDto, UpdateTasksDto } from "../../dto";
import { Tasks } from "../../models";
import { TasksRepository } from "../tasks.repository.interface";

@Injectable()
export class TasksSQLRepository implements TasksRepository {
  constructor(
    @InjectRepository(TasksEntity)
    private tasksRepository: Repository<TasksEntity>
  ) {}

  async create(tasksDto: CreateTasksDto, workspace: string, createdBy: string): Promise<Tasks> {
    const tasksData = {
      ...tasksDto,
      workspace,
      createdBy: tasksDto.createdBy || createdBy,
    };
    
    const savedTasks = await this.tasksRepository.save(tasksData as unknown as TasksEntity);
    return this.findById(savedTasks.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Tasks[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.tasksRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.tasksRepository.metadata;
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
    
    const taskss = await this.tasksRepository.find(findOptions);

    const data = await Promise.all(
      taskss.map(async (tasks) => {
        const base = this.transformEntityToResponse(tasks);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Tasks> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const tasks = await this.tasksRepository.findOne({ 
      where: whereCondition
    });
    if (!tasks) return null;
    return this.transformEntityToResponse(tasks);
  }

  async update(id: string, tasksDto: UpdateTasksDto, workspace: string): Promise<Tasks> {
    const tasks = await this.tasksRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!tasks) {
      throw new Error(`Tasks with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...tasksDto };

    await this.tasksRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const tasks = await this.tasksRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!tasks) {
      throw new Error(`Tasks with id ${id} not found in workspace ${workspace}`);
    }

    await this.tasksRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(tasks: TasksEntity): Tasks {
    const responseData: any = {
      ...tasks,
      _id: tasks.id.toString(),
      createdAt: tasks.createdAt instanceof Date 
        ? tasks.createdAt.toISOString() 
        : tasks.createdAt,
      updatedAt: tasks.updatedAt instanceof Date 
        ? tasks.updatedAt.toISOString() 
        : tasks.updatedAt,
    };

    return new Tasks(responseData);
  }

  private async appendRelations(entity: Tasks): Promise<Tasks> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const manager = this.tasksRepository.manager;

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
  /*
    if (entityData['developerId']) {
      try {
        const repository = manager.getRepository(ProfilesEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['developerId'] },
        });
        if (relatedEntity) {
          entityData['developer'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação developerId:`, error);
      }
    }
*/
  /*
    if (entityData['validatorId']) {
      try {
        const repository = manager.getRepository(ProfilesEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['validatorId'] },
        });
        if (relatedEntity) {
          entityData['validator'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação validatorId:`, error);
      }
    }
*/
  /*
    if (entityData['approverId']) {
      try {
        const repository = manager.getRepository(ProfilesEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['approverId'] },
        });
        if (relatedEntity) {
          entityData['approver'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação approverId:`, error);
      }
    }
*/
    return new Tasks(entityData);
  }

}
