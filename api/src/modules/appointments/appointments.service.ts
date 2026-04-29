import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { AppointmentsRepository } from "./repositories/appointments.repository.interface";
import { CreateAppointmentsDto, UpdateAppointmentsDto, AppointmentsResponseDto, AppointmentsFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IAppointmentsHttpResponse, IAppointmentssHttpResponse, IAppointmentsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class AppointmentsService {
  constructor(
    @Inject('AppointmentsRepository')
    private readonly appointmentsRepository: AppointmentsRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(appointmentsDto: CreateAppointmentsDto, workspace: string, createdBy: string, lang: string): Promise<IAppointmentsHttpResponse> {
    try {
      const appointments = await this.appointmentsRepository.create(appointmentsDto, workspace, createdBy);
      return new IAppointmentsHttpResponse(201, this.i18n.t('translation.appointmentss.appointments-created', { lang }), appointments);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.appointmentss.error-creating-appointments', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IAppointmentsPaginatedHttpResponse | IAppointmentssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.appointmentsRepository.findAll(workspace, page, limit, filters, sort);
        return new IAppointmentsPaginatedHttpResponse(200, this.i18n.t('translation.appointmentss.appointmentss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.appointmentsRepository.findAll(workspace, null, null, filters, sort);
        return new IAppointmentssHttpResponse(200, this.i18n.t('translation.appointmentss.appointmentss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.appointmentss.error-finding-appointmentss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IAppointmentsHttpResponse> {
    try {
      const appointments = await this.appointmentsRepository.findById(id, workspace);
      if (!appointments) {
        throw new NotFoundException(this.i18n.t('translation.appointmentss.appointments-not-found', { lang }));
      }
      return new IAppointmentsHttpResponse(200, this.i18n.t('translation.appointmentss.appointments-found', { lang }), appointments);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.appointmentss.error-finding-appointments', { lang }));
    }
  }

  async update(id: string, appointmentsDto: UpdateAppointmentsDto, workspace: string, userId: string, lang: string): Promise<IAppointmentsHttpResponse> {
    try {
      const appointments = await this.appointmentsRepository.update(id, appointmentsDto, workspace);
      return new IAppointmentsHttpResponse(200, this.i18n.t('translation.appointmentss.appointments-updated', { lang }), appointments);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.appointmentss.appointments-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.appointmentss.error-updating-appointments', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.appointmentsRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.appointmentss.appointments-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.appointmentss.appointments-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.appointmentss.error-deleting-appointments', { lang }));
    }
  }
}