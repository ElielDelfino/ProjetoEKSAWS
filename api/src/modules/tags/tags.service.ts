import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { TagsRepository } from "./repositories/tags.repository.interface";
import { CreateTagsDto, UpdateTagsDto, TagsResponseDto, TagsFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { ITagsHttpResponse, ITagssHttpResponse, ITagsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class TagsService {
  constructor(
    @Inject('TagsRepository')
    private readonly tagsRepository: TagsRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(tagsDto: CreateTagsDto, workspace: string, createdBy: string, lang: string): Promise<ITagsHttpResponse> {
    try {
      const tags = await this.tagsRepository.create(tagsDto, workspace, createdBy);
      return new ITagsHttpResponse(201, this.i18n.t('translation.tagss.tags-created', { lang }), tags);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.tagss.error-creating-tags', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<ITagsPaginatedHttpResponse | ITagssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.tagsRepository.findAll(workspace, page, limit, filters, sort);
        return new ITagsPaginatedHttpResponse(200, this.i18n.t('translation.tagss.tagss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.tagsRepository.findAll(workspace, null, null, filters, sort);
        return new ITagssHttpResponse(200, this.i18n.t('translation.tagss.tagss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.tagss.error-finding-tagss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<ITagsHttpResponse> {
    try {
      const tags = await this.tagsRepository.findById(id, workspace);
      if (!tags) {
        throw new NotFoundException(this.i18n.t('translation.tagss.tags-not-found', { lang }));
      }
      return new ITagsHttpResponse(200, this.i18n.t('translation.tagss.tags-found', { lang }), tags);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.tagss.error-finding-tags', { lang }));
    }
  }

  async update(id: string, tagsDto: UpdateTagsDto, workspace: string, userId: string, lang: string): Promise<ITagsHttpResponse> {
    try {
      const tags = await this.tagsRepository.update(id, tagsDto, workspace);
      return new ITagsHttpResponse(200, this.i18n.t('translation.tagss.tags-updated', { lang }), tags);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.tagss.tags-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.tagss.error-updating-tags', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.tagsRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.tagss.tags-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.tagss.tags-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.tagss.error-deleting-tags', { lang }));
    }
  }
}