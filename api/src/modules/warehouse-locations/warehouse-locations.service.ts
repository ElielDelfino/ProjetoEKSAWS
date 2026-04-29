import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { WarehouseLocationsRepository } from "./repositories/warehouse-locations.repository.interface";
import { CreateWarehouseLocationsDto, UpdateWarehouseLocationsDto, WarehouseLocationsResponseDto, WarehouseLocationsFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IWarehouseLocationsHttpResponse, IWarehouseLocationssHttpResponse, IWarehouseLocationsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class WarehouseLocationsService {
  constructor(
    @Inject('WarehouseLocationsRepository')
    private readonly warehouseLocationsRepository: WarehouseLocationsRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(warehouseLocationsDto: CreateWarehouseLocationsDto, workspace: string, createdBy: string, lang: string): Promise<IWarehouseLocationsHttpResponse> {
    try {
      const warehouseLocations = await this.warehouseLocationsRepository.create(warehouseLocationsDto, workspace, createdBy);
      return new IWarehouseLocationsHttpResponse(201, this.i18n.t('translation.warehouse-locationss.warehouse-locations-created', { lang }), warehouseLocations);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.warehouse-locationss.error-creating-warehouse-locations', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IWarehouseLocationsPaginatedHttpResponse | IWarehouseLocationssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.warehouseLocationsRepository.findAll(workspace, page, limit, filters, sort);
        return new IWarehouseLocationsPaginatedHttpResponse(200, this.i18n.t('translation.warehouse-locationss.warehouse-locationss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.warehouseLocationsRepository.findAll(workspace, null, null, filters, sort);
        return new IWarehouseLocationssHttpResponse(200, this.i18n.t('translation.warehouse-locationss.warehouse-locationss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.warehouse-locationss.error-finding-warehouse-locationss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IWarehouseLocationsHttpResponse> {
    try {
      const warehouseLocations = await this.warehouseLocationsRepository.findById(id, workspace);
      if (!warehouseLocations) {
        throw new NotFoundException(this.i18n.t('translation.warehouse-locationss.warehouse-locations-not-found', { lang }));
      }
      return new IWarehouseLocationsHttpResponse(200, this.i18n.t('translation.warehouse-locationss.warehouse-locations-found', { lang }), warehouseLocations);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.warehouse-locationss.error-finding-warehouse-locations', { lang }));
    }
  }

  async update(id: string, warehouseLocationsDto: UpdateWarehouseLocationsDto, workspace: string, userId: string, lang: string): Promise<IWarehouseLocationsHttpResponse> {
    try {
      const warehouseLocations = await this.warehouseLocationsRepository.update(id, warehouseLocationsDto, workspace);
      return new IWarehouseLocationsHttpResponse(200, this.i18n.t('translation.warehouse-locationss.warehouse-locations-updated', { lang }), warehouseLocations);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.warehouse-locationss.warehouse-locations-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.warehouse-locationss.error-updating-warehouse-locations', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.warehouseLocationsRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.warehouse-locationss.warehouse-locations-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.warehouse-locationss.warehouse-locations-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.warehouse-locationss.error-deleting-warehouse-locations', { lang }));
    }
  }
}