import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { ProjectFormsRepository } from "./repositories/project-forms.repository.interface";
import { CreateProjectFormsDto, UpdateProjectFormsDto, ProjectFormsResponseDto, ProjectFormsFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IProjectFormsHttpResponse, IProjectFormssHttpResponse, IProjectFormsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class ProjectFormsService {
  constructor(
    @Inject('ProjectFormsRepository')
    private readonly projectFormsRepository: ProjectFormsRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(projectFormsDto: CreateProjectFormsDto, workspace: string, createdBy: string, lang: string): Promise<IProjectFormsHttpResponse> {
    try {
      const projectForms = await this.projectFormsRepository.create(projectFormsDto, workspace, createdBy);
      return new IProjectFormsHttpResponse(201, this.i18n.t('translation.project-formss.project-forms-created', { lang }), projectForms);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.project-formss.error-creating-project-forms', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IProjectFormsPaginatedHttpResponse | IProjectFormssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.projectFormsRepository.findAll(workspace, page, limit, filters, sort);
        return new IProjectFormsPaginatedHttpResponse(200, this.i18n.t('translation.project-formss.project-formss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.projectFormsRepository.findAll(workspace, null, null, filters, sort);
        return new IProjectFormssHttpResponse(200, this.i18n.t('translation.project-formss.project-formss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.project-formss.error-finding-project-formss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IProjectFormsHttpResponse> {
    try {
      const projectForms = await this.projectFormsRepository.findById(id, workspace);
      if (!projectForms) {
        throw new NotFoundException(this.i18n.t('translation.project-formss.project-forms-not-found', { lang }));
      }
      return new IProjectFormsHttpResponse(200, this.i18n.t('translation.project-formss.project-forms-found', { lang }), projectForms);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.project-formss.error-finding-project-forms', { lang }));
    }
  }

  async update(id: string, projectFormsDto: UpdateProjectFormsDto, workspace: string, userId: string, lang: string): Promise<IProjectFormsHttpResponse> {
    try {
      const projectForms = await this.projectFormsRepository.update(id, projectFormsDto, workspace);
      return new IProjectFormsHttpResponse(200, this.i18n.t('translation.project-formss.project-forms-updated', { lang }), projectForms);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.project-formss.project-forms-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.project-formss.error-updating-project-forms', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.projectFormsRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.project-formss.project-forms-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.project-formss.project-forms-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.project-formss.error-deleting-project-forms', { lang }));
    }
  }
}