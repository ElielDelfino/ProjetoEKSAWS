import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { ProjectModulesRepository } from "./repositories/project-modules.repository.interface";
import { CreateProjectModulesDto, UpdateProjectModulesDto, ProjectModulesResponseDto, ProjectModulesFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IProjectModulesHttpResponse, IProjectModulessHttpResponse, IProjectModulesPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class ProjectModulesService {
  constructor(
    @Inject('ProjectModulesRepository')
    private readonly projectModulesRepository: ProjectModulesRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(projectModulesDto: CreateProjectModulesDto, workspace: string, createdBy: string, lang: string): Promise<IProjectModulesHttpResponse> {
    try {
      const projectModules = await this.projectModulesRepository.create(projectModulesDto, workspace, createdBy);
      return new IProjectModulesHttpResponse(201, this.i18n.t('translation.project-moduless.project-modules-created', { lang }), projectModules);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.project-moduless.error-creating-project-modules', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IProjectModulesPaginatedHttpResponse | IProjectModulessHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.projectModulesRepository.findAll(workspace, page, limit, filters, sort);
        return new IProjectModulesPaginatedHttpResponse(200, this.i18n.t('translation.project-moduless.project-moduless-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.projectModulesRepository.findAll(workspace, null, null, filters, sort);
        return new IProjectModulessHttpResponse(200, this.i18n.t('translation.project-moduless.project-moduless-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.project-moduless.error-finding-project-moduless', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IProjectModulesHttpResponse> {
    try {
      const projectModules = await this.projectModulesRepository.findById(id, workspace);
      if (!projectModules) {
        throw new NotFoundException(this.i18n.t('translation.project-moduless.project-modules-not-found', { lang }));
      }
      return new IProjectModulesHttpResponse(200, this.i18n.t('translation.project-moduless.project-modules-found', { lang }), projectModules);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.project-moduless.error-finding-project-modules', { lang }));
    }
  }

  async update(id: string, projectModulesDto: UpdateProjectModulesDto, workspace: string, userId: string, lang: string): Promise<IProjectModulesHttpResponse> {
    try {
      const projectModules = await this.projectModulesRepository.update(id, projectModulesDto, workspace);
      return new IProjectModulesHttpResponse(200, this.i18n.t('translation.project-moduless.project-modules-updated', { lang }), projectModules);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.project-moduless.project-modules-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.project-moduless.error-updating-project-modules', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.projectModulesRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.project-moduless.project-modules-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.project-moduless.project-modules-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.project-moduless.error-deleting-project-modules', { lang }));
    }
  }
}