import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { JobPositionsRepository } from "./repositories/job-positions.repository.interface";
import { CreateJobPositionsDto, UpdateJobPositionsDto, JobPositionsResponseDto, JobPositionsFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IJobPositionsHttpResponse, IJobPositionssHttpResponse, IJobPositionsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class JobPositionsService {
  constructor(
    @Inject('JobPositionsRepository')
    private readonly jobPositionsRepository: JobPositionsRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(jobPositionsDto: CreateJobPositionsDto, workspace: string, createdBy: string, lang: string): Promise<IJobPositionsHttpResponse> {
    try {
      const jobPositions = await this.jobPositionsRepository.create(jobPositionsDto, workspace, createdBy);
      return new IJobPositionsHttpResponse(201, this.i18n.t('translation.job-positionss.job-positions-created', { lang }), jobPositions);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.job-positionss.error-creating-job-positions', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IJobPositionsPaginatedHttpResponse | IJobPositionssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.jobPositionsRepository.findAll(workspace, page, limit, filters, sort);
        return new IJobPositionsPaginatedHttpResponse(200, this.i18n.t('translation.job-positionss.job-positionss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.jobPositionsRepository.findAll(workspace, null, null, filters, sort);
        return new IJobPositionssHttpResponse(200, this.i18n.t('translation.job-positionss.job-positionss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.job-positionss.error-finding-job-positionss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IJobPositionsHttpResponse> {
    try {
      const jobPositions = await this.jobPositionsRepository.findById(id, workspace);
      if (!jobPositions) {
        throw new NotFoundException(this.i18n.t('translation.job-positionss.job-positions-not-found', { lang }));
      }
      return new IJobPositionsHttpResponse(200, this.i18n.t('translation.job-positionss.job-positions-found', { lang }), jobPositions);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.job-positionss.error-finding-job-positions', { lang }));
    }
  }

  async update(id: string, jobPositionsDto: UpdateJobPositionsDto, workspace: string, userId: string, lang: string): Promise<IJobPositionsHttpResponse> {
    try {
      const jobPositions = await this.jobPositionsRepository.update(id, jobPositionsDto, workspace);
      return new IJobPositionsHttpResponse(200, this.i18n.t('translation.job-positionss.job-positions-updated', { lang }), jobPositions);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.job-positionss.job-positions-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.job-positionss.error-updating-job-positions', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.jobPositionsRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.job-positionss.job-positions-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.job-positionss.job-positions-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.job-positionss.error-deleting-job-positions', { lang }));
    }
  }
}