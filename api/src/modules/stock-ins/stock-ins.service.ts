import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { StockInsRepository } from "./repositories/stock-ins.repository.interface";
import { CreateStockInsDto, UpdateStockInsDto, StockInsResponseDto, StockInsFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IStockInsHttpResponse, IStockInssHttpResponse, IStockInsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class StockInsService {
  constructor(
    @Inject('StockInsRepository')
    private readonly stockInsRepository: StockInsRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(stockInsDto: CreateStockInsDto, workspace: string, createdBy: string, lang: string): Promise<IStockInsHttpResponse> {
    try {
      const stockIns = await this.stockInsRepository.create(stockInsDto, workspace, createdBy);
      return new IStockInsHttpResponse(201, this.i18n.t('translation.stock-inss.stock-ins-created', { lang }), stockIns);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.stock-inss.error-creating-stock-ins', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IStockInsPaginatedHttpResponse | IStockInssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.stockInsRepository.findAll(workspace, page, limit, filters, sort);
        return new IStockInsPaginatedHttpResponse(200, this.i18n.t('translation.stock-inss.stock-inss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.stockInsRepository.findAll(workspace, null, null, filters, sort);
        return new IStockInssHttpResponse(200, this.i18n.t('translation.stock-inss.stock-inss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.stock-inss.error-finding-stock-inss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IStockInsHttpResponse> {
    try {
      const stockIns = await this.stockInsRepository.findById(id, workspace);
      if (!stockIns) {
        throw new NotFoundException(this.i18n.t('translation.stock-inss.stock-ins-not-found', { lang }));
      }
      return new IStockInsHttpResponse(200, this.i18n.t('translation.stock-inss.stock-ins-found', { lang }), stockIns);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.stock-inss.error-finding-stock-ins', { lang }));
    }
  }

  async update(id: string, stockInsDto: UpdateStockInsDto, workspace: string, userId: string, lang: string): Promise<IStockInsHttpResponse> {
    try {
      const stockIns = await this.stockInsRepository.update(id, stockInsDto, workspace);
      return new IStockInsHttpResponse(200, this.i18n.t('translation.stock-inss.stock-ins-updated', { lang }), stockIns);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.stock-inss.stock-ins-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.stock-inss.error-updating-stock-ins', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.stockInsRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.stock-inss.stock-ins-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.stock-inss.stock-ins-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.stock-inss.error-deleting-stock-ins', { lang }));
    }
  }
}