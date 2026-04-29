import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { AssetsRepository } from "./repositories/assets.repository.interface";
import { CreateAssetsDto, UpdateAssetsDto, AssetsResponseDto, AssetsFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IAssetsHttpResponse, IAssetssHttpResponse, IAssetsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class AssetsService {
  constructor(
    @Inject('AssetsRepository')
    private readonly assetsRepository: AssetsRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(assetsDto: CreateAssetsDto, workspace: string, createdBy: string, lang: string): Promise<IAssetsHttpResponse> {
    try {
      const assets = await this.assetsRepository.create(assetsDto, workspace, createdBy);
      return new IAssetsHttpResponse(201, this.i18n.t('translation.assetss.assets-created', { lang }), assets);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.assetss.error-creating-assets', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IAssetsPaginatedHttpResponse | IAssetssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.assetsRepository.findAll(workspace, page, limit, filters, sort);
        return new IAssetsPaginatedHttpResponse(200, this.i18n.t('translation.assetss.assetss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.assetsRepository.findAll(workspace, null, null, filters, sort);
        return new IAssetssHttpResponse(200, this.i18n.t('translation.assetss.assetss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.assetss.error-finding-assetss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IAssetsHttpResponse> {
    try {
      const assets = await this.assetsRepository.findById(id, workspace);
      if (!assets) {
        throw new NotFoundException(this.i18n.t('translation.assetss.assets-not-found', { lang }));
      }
      return new IAssetsHttpResponse(200, this.i18n.t('translation.assetss.assets-found', { lang }), assets);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.assetss.error-finding-assets', { lang }));
    }
  }

  async update(id: string, assetsDto: UpdateAssetsDto, workspace: string, userId: string, lang: string): Promise<IAssetsHttpResponse> {
    try {
      const assets = await this.assetsRepository.update(id, assetsDto, workspace);
      return new IAssetsHttpResponse(200, this.i18n.t('translation.assetss.assets-updated', { lang }), assets);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.assetss.assets-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.assetss.error-updating-assets', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.assetsRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.assetss.assets-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.assetss.assets-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.assetss.error-deleting-assets', { lang }));
    }
  }
}