import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { TasksRepository } from "./repositories/tasks.repository.interface";
import { CreateTasksDto, UpdateTasksDto, TasksResponseDto, TasksFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { ITasksHttpResponse, ITaskssHttpResponse, ITasksPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class TasksService {
  constructor(
    @Inject('TasksRepository')
    private readonly tasksRepository: TasksRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(tasksDto: CreateTasksDto, workspace: string, createdBy: string, lang: string): Promise<ITasksHttpResponse> {
    try {
      const tasks = await this.tasksRepository.create(tasksDto, workspace, createdBy);
      return new ITasksHttpResponse(201, this.i18n.t('translation.taskss.tasks-created', { lang }), tasks);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.taskss.error-creating-tasks', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<ITasksPaginatedHttpResponse | ITaskssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.tasksRepository.findAll(workspace, page, limit, filters, sort);
        return new ITasksPaginatedHttpResponse(200, this.i18n.t('translation.taskss.taskss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.tasksRepository.findAll(workspace, null, null, filters, sort);
        return new ITaskssHttpResponse(200, this.i18n.t('translation.taskss.taskss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.taskss.error-finding-taskss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<ITasksHttpResponse> {
    try {
      const tasks = await this.tasksRepository.findById(id, workspace);
      if (!tasks) {
        throw new NotFoundException(this.i18n.t('translation.taskss.tasks-not-found', { lang }));
      }
      return new ITasksHttpResponse(200, this.i18n.t('translation.taskss.tasks-found', { lang }), tasks);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.taskss.error-finding-tasks', { lang }));
    }
  }

  async update(id: string, tasksDto: UpdateTasksDto, workspace: string, userId: string, lang: string): Promise<ITasksHttpResponse> {
    try {
      const tasks = await this.tasksRepository.update(id, tasksDto, workspace);
      return new ITasksHttpResponse(200, this.i18n.t('translation.taskss.tasks-updated', { lang }), tasks);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.taskss.tasks-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.taskss.error-updating-tasks', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.tasksRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.taskss.tasks-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.taskss.tasks-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.taskss.error-deleting-tasks', { lang }));
    }
  }
}