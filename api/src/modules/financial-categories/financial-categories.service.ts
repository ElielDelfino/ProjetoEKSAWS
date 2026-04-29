import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { FinancialCategoriesRepository } from "./repositories/financial-categories.repository.interface";
import { CreateFinancialCategoriesDto, UpdateFinancialCategoriesDto, FinancialCategoriesResponseDto, FinancialCategoriesFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IFinancialCategoriesHttpResponse, IFinancialCategoriessHttpResponse, IFinancialCategoriesPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class FinancialCategoriesService {
  constructor(
    @Inject('FinancialCategoriesRepository')
    private readonly financialCategoriesRepository: FinancialCategoriesRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(financialCategoriesDto: CreateFinancialCategoriesDto, workspace: string, createdBy: string, lang: string): Promise<IFinancialCategoriesHttpResponse> {
    try {
      const financialCategories = await this.financialCategoriesRepository.create(financialCategoriesDto, workspace, createdBy);
      return new IFinancialCategoriesHttpResponse(201, this.i18n.t('translation.financial-categoriess.financial-categories-created', { lang }), financialCategories);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.financial-categoriess.error-creating-financial-categories', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IFinancialCategoriesPaginatedHttpResponse | IFinancialCategoriessHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.financialCategoriesRepository.findAll(workspace, page, limit, filters, sort);
        return new IFinancialCategoriesPaginatedHttpResponse(200, this.i18n.t('translation.financial-categoriess.financial-categoriess-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.financialCategoriesRepository.findAll(workspace, null, null, filters, sort);
        return new IFinancialCategoriessHttpResponse(200, this.i18n.t('translation.financial-categoriess.financial-categoriess-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.financial-categoriess.error-finding-financial-categoriess', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IFinancialCategoriesHttpResponse> {
    try {
      const financialCategories = await this.financialCategoriesRepository.findById(id, workspace);
      if (!financialCategories) {
        throw new NotFoundException(this.i18n.t('translation.financial-categoriess.financial-categories-not-found', { lang }));
      }
      return new IFinancialCategoriesHttpResponse(200, this.i18n.t('translation.financial-categoriess.financial-categories-found', { lang }), financialCategories);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.financial-categoriess.error-finding-financial-categories', { lang }));
    }
  }

  async update(id: string, financialCategoriesDto: UpdateFinancialCategoriesDto, workspace: string, userId: string, lang: string): Promise<IFinancialCategoriesHttpResponse> {
    try {
      const financialCategories = await this.financialCategoriesRepository.update(id, financialCategoriesDto, workspace);
      return new IFinancialCategoriesHttpResponse(200, this.i18n.t('translation.financial-categoriess.financial-categories-updated', { lang }), financialCategories);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.financial-categoriess.financial-categories-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.financial-categoriess.error-updating-financial-categories', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.financialCategoriesRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.financial-categoriess.financial-categories-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.financial-categoriess.financial-categories-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.financial-categoriess.error-deleting-financial-categories', { lang }));
    }
  }
}