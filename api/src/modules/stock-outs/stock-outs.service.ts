import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { StockOutsRepository } from "./repositories/stock-outs.repository.interface";
import { CreateStockOutsDto, UpdateStockOutsDto, StockOutsResponseDto, StockOutsFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IStockOutsHttpResponse, IStockOutssHttpResponse, IStockOutsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class StockOutsService {
  constructor(
    @Inject('StockOutsRepository')
    private readonly stockOutsRepository: StockOutsRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(stockOutsDto: CreateStockOutsDto, workspace: string, createdBy: string, lang: string): Promise<IStockOutsHttpResponse> {
    try {
      const stockOuts = await this.stockOutsRepository.create(stockOutsDto, workspace, createdBy);
      return new IStockOutsHttpResponse(201, this.i18n.t('translation.stock-outss.stock-outs-created', { lang }), stockOuts);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.stock-outss.error-creating-stock-outs', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IStockOutsPaginatedHttpResponse | IStockOutssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.stockOutsRepository.findAll(workspace, page, limit, filters, sort);
        return new IStockOutsPaginatedHttpResponse(200, this.i18n.t('translation.stock-outss.stock-outss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.stockOutsRepository.findAll(workspace, null, null, filters, sort);
        return new IStockOutssHttpResponse(200, this.i18n.t('translation.stock-outss.stock-outss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.stock-outss.error-finding-stock-outss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IStockOutsHttpResponse> {
    try {
      const stockOuts = await this.stockOutsRepository.findById(id, workspace);
      if (!stockOuts) {
        throw new NotFoundException(this.i18n.t('translation.stock-outss.stock-outs-not-found', { lang }));
      }
      return new IStockOutsHttpResponse(200, this.i18n.t('translation.stock-outss.stock-outs-found', { lang }), stockOuts);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.stock-outss.error-finding-stock-outs', { lang }));
    }
  }

  async update(id: string, stockOutsDto: UpdateStockOutsDto, workspace: string, userId: string, lang: string): Promise<IStockOutsHttpResponse> {
    try {
      const stockOuts = await this.stockOutsRepository.update(id, stockOutsDto, workspace);
      return new IStockOutsHttpResponse(200, this.i18n.t('translation.stock-outss.stock-outs-updated', { lang }), stockOuts);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.stock-outss.stock-outs-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.stock-outss.error-updating-stock-outs', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.stockOutsRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.stock-outss.stock-outs-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.stock-outss.stock-outs-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.stock-outss.error-deleting-stock-outs', { lang }));
    }
  }
}