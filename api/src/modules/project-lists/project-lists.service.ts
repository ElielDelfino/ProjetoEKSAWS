import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { ProjectListsRepository } from "./repositories/project-lists.repository.interface";
import { CreateProjectListsDto, UpdateProjectListsDto, ProjectListsResponseDto, ProjectListsFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IProjectListsHttpResponse, IProjectListssHttpResponse, IProjectListsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class ProjectListsService {
  constructor(
    @Inject('ProjectListsRepository')
    private readonly projectListsRepository: ProjectListsRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(projectListsDto: CreateProjectListsDto, workspace: string, createdBy: string, lang: string): Promise<IProjectListsHttpResponse> {
    try {
      const projectLists = await this.projectListsRepository.create(projectListsDto, workspace, createdBy);
      return new IProjectListsHttpResponse(201, this.i18n.t('translation.project-listss.project-lists-created', { lang }), projectLists);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.project-listss.error-creating-project-lists', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IProjectListsPaginatedHttpResponse | IProjectListssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.projectListsRepository.findAll(workspace, page, limit, filters, sort);
        return new IProjectListsPaginatedHttpResponse(200, this.i18n.t('translation.project-listss.project-listss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.projectListsRepository.findAll(workspace, null, null, filters, sort);
        return new IProjectListssHttpResponse(200, this.i18n.t('translation.project-listss.project-listss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.project-listss.error-finding-project-listss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IProjectListsHttpResponse> {
    try {
      const projectLists = await this.projectListsRepository.findById(id, workspace);
      if (!projectLists) {
        throw new NotFoundException(this.i18n.t('translation.project-listss.project-lists-not-found', { lang }));
      }
      return new IProjectListsHttpResponse(200, this.i18n.t('translation.project-listss.project-lists-found', { lang }), projectLists);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.project-listss.error-finding-project-lists', { lang }));
    }
  }

  async update(id: string, projectListsDto: UpdateProjectListsDto, workspace: string, userId: string, lang: string): Promise<IProjectListsHttpResponse> {
    try {
      const projectLists = await this.projectListsRepository.update(id, projectListsDto, workspace);
      return new IProjectListsHttpResponse(200, this.i18n.t('translation.project-listss.project-lists-updated', { lang }), projectLists);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.project-listss.project-lists-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.project-listss.error-updating-project-lists', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.projectListsRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.project-listss.project-lists-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.project-listss.project-lists-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.project-listss.error-deleting-project-lists', { lang }));
    }
  }
}