import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { HumanResourcesRepository } from "./repositories/human-resources.repository.interface";
import { CreateHumanResourcesDto, UpdateHumanResourcesDto, HumanResourcesResponseDto, HumanResourcesFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IHumanResourcesHttpResponse, IHumanResourcessHttpResponse, IHumanResourcesPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class HumanResourcesService {
  constructor(
    @Inject('HumanResourcesRepository')
    private readonly humanResourcesRepository: HumanResourcesRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(humanResourcesDto: CreateHumanResourcesDto, workspace: string, createdBy: string, lang: string): Promise<IHumanResourcesHttpResponse> {
    try {
      const humanResources = await this.humanResourcesRepository.create(humanResourcesDto, workspace, createdBy);
      return new IHumanResourcesHttpResponse(201, this.i18n.t('translation.human-resourcess.human-resources-created', { lang }), humanResources);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.human-resourcess.error-creating-human-resources', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IHumanResourcesPaginatedHttpResponse | IHumanResourcessHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.humanResourcesRepository.findAll(workspace, page, limit, filters, sort);
        return new IHumanResourcesPaginatedHttpResponse(200, this.i18n.t('translation.human-resourcess.human-resourcess-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.humanResourcesRepository.findAll(workspace, null, null, filters, sort);
        return new IHumanResourcessHttpResponse(200, this.i18n.t('translation.human-resourcess.human-resourcess-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.human-resourcess.error-finding-human-resourcess', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IHumanResourcesHttpResponse> {
    try {
      const humanResources = await this.humanResourcesRepository.findById(id, workspace);
      if (!humanResources) {
        throw new NotFoundException(this.i18n.t('translation.human-resourcess.human-resources-not-found', { lang }));
      }
      return new IHumanResourcesHttpResponse(200, this.i18n.t('translation.human-resourcess.human-resources-found', { lang }), humanResources);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.human-resourcess.error-finding-human-resources', { lang }));
    }
  }

  async update(id: string, humanResourcesDto: UpdateHumanResourcesDto, workspace: string, userId: string, lang: string): Promise<IHumanResourcesHttpResponse> {
    try {
      const humanResources = await this.humanResourcesRepository.update(id, humanResourcesDto, workspace);
      return new IHumanResourcesHttpResponse(200, this.i18n.t('translation.human-resourcess.human-resources-updated', { lang }), humanResources);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.human-resourcess.human-resources-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.human-resourcess.error-updating-human-resources', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.humanResourcesRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.human-resourcess.human-resources-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.human-resourcess.human-resources-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.human-resourcess.error-deleting-human-resources', { lang }));
    }
  }
}