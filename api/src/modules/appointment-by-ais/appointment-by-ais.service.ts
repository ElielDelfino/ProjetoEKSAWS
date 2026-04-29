import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { AppointmentByAisRepository } from "./repositories/appointment-by-ais.repository.interface";
import { CreateAppointmentByAisDto, UpdateAppointmentByAisDto, AppointmentByAisResponseDto, AppointmentByAisFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IAppointmentByAisHttpResponse, IAppointmentByAissHttpResponse, IAppointmentByAisPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class AppointmentByAisService {
  constructor(
    @Inject('AppointmentByAisRepository')
    private readonly appointmentByAisRepository: AppointmentByAisRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(appointmentByAisDto: CreateAppointmentByAisDto, workspace: string, createdBy: string, lang: string): Promise<IAppointmentByAisHttpResponse> {
    try {
      const appointmentByAis = await this.appointmentByAisRepository.create(appointmentByAisDto, workspace, createdBy);
      return new IAppointmentByAisHttpResponse(201, this.i18n.t('translation.appointment-by-aiss.appointment-by-ais-created', { lang }), appointmentByAis);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.appointment-by-aiss.error-creating-appointment-by-ais', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IAppointmentByAisPaginatedHttpResponse | IAppointmentByAissHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.appointmentByAisRepository.findAll(workspace, page, limit, filters, sort);
        return new IAppointmentByAisPaginatedHttpResponse(200, this.i18n.t('translation.appointment-by-aiss.appointment-by-aiss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.appointmentByAisRepository.findAll(workspace, null, null, filters, sort);
        return new IAppointmentByAissHttpResponse(200, this.i18n.t('translation.appointment-by-aiss.appointment-by-aiss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.appointment-by-aiss.error-finding-appointment-by-aiss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IAppointmentByAisHttpResponse> {
    try {
      const appointmentByAis = await this.appointmentByAisRepository.findById(id, workspace);
      if (!appointmentByAis) {
        throw new NotFoundException(this.i18n.t('translation.appointment-by-aiss.appointment-by-ais-not-found', { lang }));
      }
      return new IAppointmentByAisHttpResponse(200, this.i18n.t('translation.appointment-by-aiss.appointment-by-ais-found', { lang }), appointmentByAis);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.appointment-by-aiss.error-finding-appointment-by-ais', { lang }));
    }
  }

  async update(id: string, appointmentByAisDto: UpdateAppointmentByAisDto, workspace: string, userId: string, lang: string): Promise<IAppointmentByAisHttpResponse> {
    try {
      const appointmentByAis = await this.appointmentByAisRepository.update(id, appointmentByAisDto, workspace);
      return new IAppointmentByAisHttpResponse(200, this.i18n.t('translation.appointment-by-aiss.appointment-by-ais-updated', { lang }), appointmentByAis);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.appointment-by-aiss.appointment-by-ais-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.appointment-by-aiss.error-updating-appointment-by-ais', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.appointmentByAisRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.appointment-by-aiss.appointment-by-ais-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.appointment-by-aiss.appointment-by-ais-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.appointment-by-aiss.error-deleting-appointment-by-ais', { lang }));
    }
  }
}