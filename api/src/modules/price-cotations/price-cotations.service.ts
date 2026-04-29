import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { PriceCotationsRepository } from "./repositories/price-cotations.repository.interface";
import { CreatePriceCotationsDto, UpdatePriceCotationsDto, PriceCotationsResponseDto, PriceCotationsFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IPriceCotationsHttpResponse, IPriceCotationssHttpResponse, IPriceCotationsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class PriceCotationsService {
  constructor(
    @Inject('PriceCotationsRepository')
    private readonly priceCotationsRepository: PriceCotationsRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(priceCotationsDto: CreatePriceCotationsDto, workspace: string, createdBy: string, lang: string): Promise<IPriceCotationsHttpResponse> {
    try {
      const priceCotations = await this.priceCotationsRepository.create(priceCotationsDto, workspace, createdBy);
      return new IPriceCotationsHttpResponse(201, this.i18n.t('translation.price-cotationss.price-cotations-created', { lang }), priceCotations);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.price-cotationss.error-creating-price-cotations', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IPriceCotationsPaginatedHttpResponse | IPriceCotationssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.priceCotationsRepository.findAll(workspace, page, limit, filters, sort);
        return new IPriceCotationsPaginatedHttpResponse(200, this.i18n.t('translation.price-cotationss.price-cotationss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.priceCotationsRepository.findAll(workspace, null, null, filters, sort);
        return new IPriceCotationssHttpResponse(200, this.i18n.t('translation.price-cotationss.price-cotationss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.price-cotationss.error-finding-price-cotationss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IPriceCotationsHttpResponse> {
    try {
      const priceCotations = await this.priceCotationsRepository.findById(id, workspace);
      if (!priceCotations) {
        throw new NotFoundException(this.i18n.t('translation.price-cotationss.price-cotations-not-found', { lang }));
      }
      return new IPriceCotationsHttpResponse(200, this.i18n.t('translation.price-cotationss.price-cotations-found', { lang }), priceCotations);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.price-cotationss.error-finding-price-cotations', { lang }));
    }
  }

  async update(id: string, priceCotationsDto: UpdatePriceCotationsDto, workspace: string, userId: string, lang: string): Promise<IPriceCotationsHttpResponse> {
    try {
      const priceCotations = await this.priceCotationsRepository.update(id, priceCotationsDto, workspace);
      return new IPriceCotationsHttpResponse(200, this.i18n.t('translation.price-cotationss.price-cotations-updated', { lang }), priceCotations);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.price-cotationss.price-cotations-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.price-cotationss.error-updating-price-cotations', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.priceCotationsRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.price-cotationss.price-cotations-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.price-cotationss.price-cotations-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.price-cotationss.error-deleting-price-cotations', { lang }));
    }
  }
}