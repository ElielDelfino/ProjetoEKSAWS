import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { ProjectsRepository } from "./repositories/projects.repository.interface";
import { CreateProjectsDto, UpdateProjectsDto, ProjectsResponseDto, ProjectsFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IProjectsHttpResponse, IProjectssHttpResponse, IProjectsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class ProjectsService {
  constructor(
    @Inject('ProjectsRepository')
    private readonly projectsRepository: ProjectsRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(projectsDto: CreateProjectsDto, workspace: string, createdBy: string, lang: string): Promise<IProjectsHttpResponse> {
    try {
      const projects = await this.projectsRepository.create(projectsDto, workspace, createdBy);
      return new IProjectsHttpResponse(201, this.i18n.t('translation.projectss.projects-created', { lang }), projects);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.projectss.error-creating-projects', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IProjectsPaginatedHttpResponse | IProjectssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.projectsRepository.findAll(workspace, page, limit, filters, sort);
        return new IProjectsPaginatedHttpResponse(200, this.i18n.t('translation.projectss.projectss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.projectsRepository.findAll(workspace, null, null, filters, sort);
        return new IProjectssHttpResponse(200, this.i18n.t('translation.projectss.projectss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.projectss.error-finding-projectss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IProjectsHttpResponse> {
    try {
      const projects = await this.projectsRepository.findById(id, workspace);
      if (!projects) {
        throw new NotFoundException(this.i18n.t('translation.projectss.projects-not-found', { lang }));
      }
      return new IProjectsHttpResponse(200, this.i18n.t('translation.projectss.projects-found', { lang }), projects);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.projectss.error-finding-projects', { lang }));
    }
  }

  async update(id: string, projectsDto: UpdateProjectsDto, workspace: string, userId: string, lang: string): Promise<IProjectsHttpResponse> {
    try {
      const projects = await this.projectsRepository.update(id, projectsDto, workspace);
      return new IProjectsHttpResponse(200, this.i18n.t('translation.projectss.projects-updated', { lang }), projects);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.projectss.projects-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.projectss.error-updating-projects', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.projectsRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.projectss.projects-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.projectss.projects-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.projectss.error-deleting-projects', { lang }));
    }
  }
}