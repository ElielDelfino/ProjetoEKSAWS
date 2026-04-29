import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { CartsRepository } from "./repositories/carts.repository.interface";
import { CreateCartsDto, UpdateCartsDto, CartsResponseDto, CartsFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { ICartsHttpResponse, ICartssHttpResponse, ICartsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class CartsService {
  constructor(
    @Inject('CartsRepository')
    private readonly cartsRepository: CartsRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(cartsDto: CreateCartsDto, workspace: string, createdBy: string, lang: string): Promise<ICartsHttpResponse> {
    try {
      const carts = await this.cartsRepository.create(cartsDto, workspace, createdBy);
      return new ICartsHttpResponse(201, this.i18n.t('translation.cartss.carts-created', { lang }), carts);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.cartss.error-creating-carts', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<ICartsPaginatedHttpResponse | ICartssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.cartsRepository.findAll(workspace, page, limit, filters, sort);
        return new ICartsPaginatedHttpResponse(200, this.i18n.t('translation.cartss.cartss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.cartsRepository.findAll(workspace, null, null, filters, sort);
        return new ICartssHttpResponse(200, this.i18n.t('translation.cartss.cartss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.cartss.error-finding-cartss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<ICartsHttpResponse> {
    try {
      const carts = await this.cartsRepository.findById(id, workspace);
      if (!carts) {
        throw new NotFoundException(this.i18n.t('translation.cartss.carts-not-found', { lang }));
      }
      return new ICartsHttpResponse(200, this.i18n.t('translation.cartss.carts-found', { lang }), carts);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.cartss.error-finding-carts', { lang }));
    }
  }

  async update(id: string, cartsDto: UpdateCartsDto, workspace: string, userId: string, lang: string): Promise<ICartsHttpResponse> {
    try {
      const carts = await this.cartsRepository.update(id, cartsDto, workspace);
      return new ICartsHttpResponse(200, this.i18n.t('translation.cartss.carts-updated', { lang }), carts);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.cartss.carts-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.cartss.error-updating-carts', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.cartsRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.cartss.carts-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.cartss.carts-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.cartss.error-deleting-carts', { lang }));
    }
  }
}