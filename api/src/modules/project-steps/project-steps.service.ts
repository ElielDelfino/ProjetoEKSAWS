import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { ProjectStepsRepository } from "./repositories/project-steps.repository.interface";
import { CreateProjectStepsDto, UpdateProjectStepsDto, ProjectStepsResponseDto, ProjectStepsFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IProjectStepsHttpResponse, IProjectStepssHttpResponse, IProjectStepsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class ProjectStepsService {
  constructor(
    @Inject('ProjectStepsRepository')
    private readonly projectStepsRepository: ProjectStepsRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(projectStepsDto: CreateProjectStepsDto, workspace: string, createdBy: string, lang: string): Promise<IProjectStepsHttpResponse> {
    try {
      const projectSteps = await this.projectStepsRepository.create(projectStepsDto, workspace, createdBy);
      return new IProjectStepsHttpResponse(201, this.i18n.t('translation.project-stepss.project-steps-created', { lang }), projectSteps);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.project-stepss.error-creating-project-steps', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IProjectStepsPaginatedHttpResponse | IProjectStepssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.projectStepsRepository.findAll(workspace, page, limit, filters, sort);
        return new IProjectStepsPaginatedHttpResponse(200, this.i18n.t('translation.project-stepss.project-stepss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.projectStepsRepository.findAll(workspace, null, null, filters, sort);
        return new IProjectStepssHttpResponse(200, this.i18n.t('translation.project-stepss.project-stepss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.project-stepss.error-finding-project-stepss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IProjectStepsHttpResponse> {
    try {
      const projectSteps = await this.projectStepsRepository.findById(id, workspace);
      if (!projectSteps) {
        throw new NotFoundException(this.i18n.t('translation.project-stepss.project-steps-not-found', { lang }));
      }
      return new IProjectStepsHttpResponse(200, this.i18n.t('translation.project-stepss.project-steps-found', { lang }), projectSteps);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.project-stepss.error-finding-project-steps', { lang }));
    }
  }

  async update(id: string, projectStepsDto: UpdateProjectStepsDto, workspace: string, userId: string, lang: string): Promise<IProjectStepsHttpResponse> {
    try {
      const projectSteps = await this.projectStepsRepository.update(id, projectStepsDto, workspace);
      return new IProjectStepsHttpResponse(200, this.i18n.t('translation.project-stepss.project-steps-updated', { lang }), projectSteps);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.project-stepss.project-steps-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.project-stepss.error-updating-project-steps', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.projectStepsRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.project-stepss.project-steps-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.project-stepss.project-steps-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.project-stepss.error-deleting-project-steps', { lang }));
    }
  }
}