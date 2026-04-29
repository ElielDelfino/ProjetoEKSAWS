import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { ProductRentalsRepository } from "./repositories/product-rentals.repository.interface";
import { CreateProductRentalsDto, UpdateProductRentalsDto, ProductRentalsResponseDto, ProductRentalsFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IProductRentalsHttpResponse, IProductRentalssHttpResponse, IProductRentalsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class ProductRentalsService {
  constructor(
    @Inject('ProductRentalsRepository')
    private readonly productRentalsRepository: ProductRentalsRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(productRentalsDto: CreateProductRentalsDto, workspace: string, createdBy: string, lang: string): Promise<IProductRentalsHttpResponse> {
    try {
      const productRentals = await this.productRentalsRepository.create(productRentalsDto, workspace, createdBy);
      return new IProductRentalsHttpResponse(201, this.i18n.t('translation.product-rentalss.product-rentals-created', { lang }), productRentals);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.product-rentalss.error-creating-product-rentals', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IProductRentalsPaginatedHttpResponse | IProductRentalssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.productRentalsRepository.findAll(workspace, page, limit, filters, sort);
        return new IProductRentalsPaginatedHttpResponse(200, this.i18n.t('translation.product-rentalss.product-rentalss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.productRentalsRepository.findAll(workspace, null, null, filters, sort);
        return new IProductRentalssHttpResponse(200, this.i18n.t('translation.product-rentalss.product-rentalss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.product-rentalss.error-finding-product-rentalss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IProductRentalsHttpResponse> {
    try {
      const productRentals = await this.productRentalsRepository.findById(id, workspace);
      if (!productRentals) {
        throw new NotFoundException(this.i18n.t('translation.product-rentalss.product-rentals-not-found', { lang }));
      }
      return new IProductRentalsHttpResponse(200, this.i18n.t('translation.product-rentalss.product-rentals-found', { lang }), productRentals);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.product-rentalss.error-finding-product-rentals', { lang }));
    }
  }

  async update(id: string, productRentalsDto: UpdateProductRentalsDto, workspace: string, userId: string, lang: string): Promise<IProductRentalsHttpResponse> {
    try {
      const productRentals = await this.productRentalsRepository.update(id, productRentalsDto, workspace);
      return new IProductRentalsHttpResponse(200, this.i18n.t('translation.product-rentalss.product-rentals-updated', { lang }), productRentals);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.product-rentalss.product-rentals-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.product-rentalss.error-updating-product-rentals', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.productRentalsRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.product-rentalss.product-rentals-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.product-rentalss.product-rentals-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.product-rentalss.error-deleting-product-rentals', { lang }));
    }
  }
}