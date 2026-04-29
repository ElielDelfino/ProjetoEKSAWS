import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { ServicesRepository } from "./repositories/services.repository.interface";
import { CreateServicesDto, UpdateServicesDto, ServicesResponseDto, ServicesFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IServicesHttpResponse, IServicessHttpResponse, IServicesPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class ServicesService {
  constructor(
    @Inject('ServicesRepository')
    private readonly servicesRepository: ServicesRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(servicesDto: CreateServicesDto, workspace: string, createdBy: string, lang: string): Promise<IServicesHttpResponse> {
    try {
      const services = await this.servicesRepository.create(servicesDto, workspace, createdBy);
      return new IServicesHttpResponse(201, this.i18n.t('translation.servicess.services-created', { lang }), services);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.servicess.error-creating-services', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IServicesPaginatedHttpResponse | IServicessHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.servicesRepository.findAll(workspace, page, limit, filters, sort);
        return new IServicesPaginatedHttpResponse(200, this.i18n.t('translation.servicess.servicess-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.servicesRepository.findAll(workspace, null, null, filters, sort);
        return new IServicessHttpResponse(200, this.i18n.t('translation.servicess.servicess-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.servicess.error-finding-servicess', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IServicesHttpResponse> {
    try {
      const services = await this.servicesRepository.findById(id, workspace);
      if (!services) {
        throw new NotFoundException(this.i18n.t('translation.servicess.services-not-found', { lang }));
      }
      return new IServicesHttpResponse(200, this.i18n.t('translation.servicess.services-found', { lang }), services);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.servicess.error-finding-services', { lang }));
    }
  }

  async update(id: string, servicesDto: UpdateServicesDto, workspace: string, userId: string, lang: string): Promise<IServicesHttpResponse> {
    try {
      const services = await this.servicesRepository.update(id, servicesDto, workspace);
      return new IServicesHttpResponse(200, this.i18n.t('translation.servicess.services-updated', { lang }), services);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.servicess.services-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.servicess.error-updating-services', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.servicesRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.servicess.services-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.servicess.services-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.servicess.error-deleting-services', { lang }));
    }
  }
}