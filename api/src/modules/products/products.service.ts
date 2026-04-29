import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { ProductsRepository } from "./repositories/products.repository.interface";
import { CreateProductsDto, UpdateProductsDto, ProductsResponseDto, ProductsFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IProductsHttpResponse, IProductssHttpResponse, IProductsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class ProductsService {
  constructor(
    @Inject('ProductsRepository')
    private readonly productsRepository: ProductsRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(productsDto: CreateProductsDto, workspace: string, createdBy: string, lang: string): Promise<IProductsHttpResponse> {
    try {
      const products = await this.productsRepository.create(productsDto, workspace, createdBy);
      return new IProductsHttpResponse(201, this.i18n.t('translation.productss.products-created', { lang }), products);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.productss.error-creating-products', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IProductsPaginatedHttpResponse | IProductssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.productsRepository.findAll(workspace, page, limit, filters, sort);
        return new IProductsPaginatedHttpResponse(200, this.i18n.t('translation.productss.productss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.productsRepository.findAll(workspace, null, null, filters, sort);
        return new IProductssHttpResponse(200, this.i18n.t('translation.productss.productss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.productss.error-finding-productss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IProductsHttpResponse> {
    try {
      const products = await this.productsRepository.findById(id, workspace);
      if (!products) {
        throw new NotFoundException(this.i18n.t('translation.productss.products-not-found', { lang }));
      }
      return new IProductsHttpResponse(200, this.i18n.t('translation.productss.products-found', { lang }), products);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.productss.error-finding-products', { lang }));
    }
  }

  async update(id: string, productsDto: UpdateProductsDto, workspace: string, userId: string, lang: string): Promise<IProductsHttpResponse> {
    try {
      const products = await this.productsRepository.update(id, productsDto, workspace);
      return new IProductsHttpResponse(200, this.i18n.t('translation.productss.products-updated', { lang }), products);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.productss.products-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.productss.error-updating-products', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.productsRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.productss.products-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.productss.products-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.productss.error-deleting-products', { lang }));
    }
  }
}