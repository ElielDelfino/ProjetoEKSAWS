import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { AvailabilitySchedulesRepository } from "./repositories/availability-schedules.repository.interface";
import { CreateAvailabilitySchedulesDto, UpdateAvailabilitySchedulesDto, AvailabilitySchedulesResponseDto, AvailabilitySchedulesFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IAvailabilitySchedulesHttpResponse, IAvailabilitySchedulessHttpResponse, IAvailabilitySchedulesPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class AvailabilitySchedulesService {
  constructor(
    @Inject('AvailabilitySchedulesRepository')
    private readonly availabilitySchedulesRepository: AvailabilitySchedulesRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(availabilitySchedulesDto: CreateAvailabilitySchedulesDto, workspace: string, createdBy: string, lang: string): Promise<IAvailabilitySchedulesHttpResponse> {
    try {
      const availabilitySchedules = await this.availabilitySchedulesRepository.create(availabilitySchedulesDto, workspace, createdBy);
      return new IAvailabilitySchedulesHttpResponse(201, this.i18n.t('translation.availability-scheduless.availability-schedules-created', { lang }), availabilitySchedules);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.availability-scheduless.error-creating-availability-schedules', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IAvailabilitySchedulesPaginatedHttpResponse | IAvailabilitySchedulessHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.availabilitySchedulesRepository.findAll(workspace, page, limit, filters, sort);
        return new IAvailabilitySchedulesPaginatedHttpResponse(200, this.i18n.t('translation.availability-scheduless.availability-scheduless-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.availabilitySchedulesRepository.findAll(workspace, null, null, filters, sort);
        return new IAvailabilitySchedulessHttpResponse(200, this.i18n.t('translation.availability-scheduless.availability-scheduless-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.availability-scheduless.error-finding-availability-scheduless', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IAvailabilitySchedulesHttpResponse> {
    try {
      const availabilitySchedules = await this.availabilitySchedulesRepository.findById(id, workspace);
      if (!availabilitySchedules) {
        throw new NotFoundException(this.i18n.t('translation.availability-scheduless.availability-schedules-not-found', { lang }));
      }
      return new IAvailabilitySchedulesHttpResponse(200, this.i18n.t('translation.availability-scheduless.availability-schedules-found', { lang }), availabilitySchedules);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.availability-scheduless.error-finding-availability-schedules', { lang }));
    }
  }

  async update(id: string, availabilitySchedulesDto: UpdateAvailabilitySchedulesDto, workspace: string, userId: string, lang: string): Promise<IAvailabilitySchedulesHttpResponse> {
    try {
      const availabilitySchedules = await this.availabilitySchedulesRepository.update(id, availabilitySchedulesDto, workspace);
      return new IAvailabilitySchedulesHttpResponse(200, this.i18n.t('translation.availability-scheduless.availability-schedules-updated', { lang }), availabilitySchedules);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.availability-scheduless.availability-schedules-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.availability-scheduless.error-updating-availability-schedules', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.availabilitySchedulesRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.availability-scheduless.availability-schedules-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.availability-scheduless.availability-schedules-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.availability-scheduless.error-deleting-availability-schedules', { lang }));
    }
  }
}