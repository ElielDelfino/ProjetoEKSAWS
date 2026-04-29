import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { JobsRepository } from "./repositories/jobs.repository.interface";
import { CreateJobsDto, UpdateJobsDto, JobsResponseDto, JobsFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IJobsHttpResponse, IJobssHttpResponse, IJobsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class JobsService {
  constructor(
    @Inject('JobsRepository')
    private readonly jobsRepository: JobsRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(jobsDto: CreateJobsDto, workspace: string, createdBy: string, lang: string): Promise<IJobsHttpResponse> {
    try {
      const jobs = await this.jobsRepository.create(jobsDto, workspace, createdBy);
      return new IJobsHttpResponse(201, this.i18n.t('translation.jobss.jobs-created', { lang }), jobs);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.jobss.error-creating-jobs', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IJobsPaginatedHttpResponse | IJobssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.jobsRepository.findAll(workspace, page, limit, filters, sort);
        return new IJobsPaginatedHttpResponse(200, this.i18n.t('translation.jobss.jobss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.jobsRepository.findAll(workspace, null, null, filters, sort);
        return new IJobssHttpResponse(200, this.i18n.t('translation.jobss.jobss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.jobss.error-finding-jobss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IJobsHttpResponse> {
    try {
      const jobs = await this.jobsRepository.findById(id, workspace);
      if (!jobs) {
        throw new NotFoundException(this.i18n.t('translation.jobss.jobs-not-found', { lang }));
      }
      return new IJobsHttpResponse(200, this.i18n.t('translation.jobss.jobs-found', { lang }), jobs);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.jobss.error-finding-jobs', { lang }));
    }
  }

  async update(id: string, jobsDto: UpdateJobsDto, workspace: string, userId: string, lang: string): Promise<IJobsHttpResponse> {
    try {
      const jobs = await this.jobsRepository.update(id, jobsDto, workspace);
      return new IJobsHttpResponse(200, this.i18n.t('translation.jobss.jobs-updated', { lang }), jobs);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.jobss.jobs-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.jobss.error-updating-jobs', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.jobsRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.jobss.jobs-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.jobss.jobs-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.jobss.error-deleting-jobs', { lang }));
    }
  }
}