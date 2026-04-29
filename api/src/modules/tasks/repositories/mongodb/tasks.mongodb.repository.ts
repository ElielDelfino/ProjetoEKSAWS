import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MongoDBTasks, TasksDocument } from "./tasks.schema";
import { CreateTasksDto, UpdateTasksDto } from "../../dto";
import { Tasks } from "../../models";
import { TasksRepository } from "../tasks.repository.interface";

@Injectable()
export class TasksMongoDBRepository implements TasksRepository {
  constructor(
    @InjectModel(MongoDBTasks.name)
    private tasksModel: Model<TasksDocument>
  ) {}

  async create(tasksDto: CreateTasksDto, workspace: string, createdBy: string): Promise<Tasks> {
    const tasksData = {
      ...tasksDto,
      workspace,
      createdBy: tasksDto.createdBy || createdBy,
    };
    
    const createdTasks = new this.tasksModel(tasksData);
    const savedTasks = await createdTasks.save();
    return this.transformDocumentToResponse(savedTasks);
  }


  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Tasks[], total: number }> {
    let query: any = {};
    if (workspace !== null) {
      query.workspace = workspace;
    }
    
    if (filters) {
      const filtersObj = JSON.parse(filters);
      query = { ...query, ...filtersObj };
    }

    // Get total count
    const total = await this.tasksModel.countDocuments(query);
    
    // Build sort object
    let sortObject: any = { createdAt: -1 };
    if (sort && sort.field && sort.direction) {
      const schema = this.tasksModel.schema;
      const fieldExists = schema.paths[sort.field] || schema.paths[`${sort.field}`];
      if (fieldExists) {
        sortObject = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
      }
    }
    
    let taskssQuery = this.tasksModel.find(query).sort(sortObject);
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      taskssQuery = taskssQuery.skip(skip).limit(limit);
    }
    
    const taskss = await taskssQuery.lean();

    const data = await Promise.all(
      taskss.map(async (tasks) => {
        const base = this.transformDocumentToResponse(tasks);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Tasks> {
    const query: any = { _id: id };
    if (workspace !== null) {
      query.workspace = workspace;
    }
    const tasks = await this.tasksModel.findOne(query).lean();
    if (!tasks) return null;
          const transformedtasks = this.transformDocumentToResponse(tasks);
      return this.appendRelations(transformedtasks);
      }

  async update(id: string, tasksDto: UpdateTasksDto, workspace: string): Promise<Tasks> {
    const tasks = await this.tasksModel.findOne({ _id: id, workspace });
    
    if (!tasks) {
      throw new Error(`Tasks with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...tasksDto };

    const updatedTasks = await this.tasksModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
    return this.transformDocumentToResponse(updatedTasks);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const tasks = await this.tasksModel.findOne({ _id: id, workspace });
    
    if (!tasks) {
      throw new Error(`Tasks with id ${id} not found in workspace ${workspace}`);
    }

    await this.tasksModel.findByIdAndDelete(id);
  }

  // Helper methods
  private transformDocumentToResponse(tasks: any): Tasks {
    const responseData: any = {
      ...tasks,
      _id: tasks._id.toString(),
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
    const connection = this.tasksModel.db;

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

    if (entityData['developerId']) {
      try {
        const model = connection.model('MongoDBPersonProfile');
        const relatedDocument = await model.findById(entityData['developerId']).lean();
        if (relatedDocument) {
          entityData['developer'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação developerId:`, error);
      }
    }

    if (entityData['validatorId']) {
      try {
        const model = connection.model('MongoDBPersonProfile');
        const relatedDocument = await model.findById(entityData['validatorId']).lean();
        if (relatedDocument) {
          entityData['validator'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação validatorId:`, error);
      }
    }

    if (entityData['approverId']) {
      try {
        const model = connection.model('MongoDBPersonProfile');
        const relatedDocument = await model.findById(entityData['approverId']).lean();
        if (relatedDocument) {
          entityData['approver'] = relatedDocument;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação approverId:`, error);
      }
    }


    const userModel = connection.model('MongoDBUser');
    const userDocument: any = await userModel.findById(entityData['createdBy']).lean();
    if (userDocument) {
      entityData['_creator'] = { username: userDocument.email.split('@')[0], id: userDocument._id.toString() };
    }
    return new Tasks(entityData);
  }
}
