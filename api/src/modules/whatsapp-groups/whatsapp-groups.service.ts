import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { WhatsappGroupsRepository } from "./repositories/whatsapp-groups.repository.interface";
import { CreateWhatsappGroupsDto, UpdateWhatsappGroupsDto, WhatsappGroupsResponseDto, WhatsappGroupsFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IWhatsappGroupsHttpResponse, IWhatsappGroupssHttpResponse, IWhatsappGroupsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class WhatsappGroupsService {
  constructor(
    @Inject('WhatsappGroupsRepository')
    private readonly whatsappGroupsRepository: WhatsappGroupsRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(whatsappGroupsDto: CreateWhatsappGroupsDto, workspace: string, createdBy: string, lang: string): Promise<IWhatsappGroupsHttpResponse> {
    try {
      const whatsappGroups = await this.whatsappGroupsRepository.create(whatsappGroupsDto, workspace, createdBy);
      return new IWhatsappGroupsHttpResponse(201, this.i18n.t('translation.whatsapp-groupss.whatsapp-groups-created', { lang }), whatsappGroups);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.whatsapp-groupss.error-creating-whatsapp-groups', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IWhatsappGroupsPaginatedHttpResponse | IWhatsappGroupssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.whatsappGroupsRepository.findAll(workspace, page, limit, filters, sort);
        return new IWhatsappGroupsPaginatedHttpResponse(200, this.i18n.t('translation.whatsapp-groupss.whatsapp-groupss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.whatsappGroupsRepository.findAll(workspace, null, null, filters, sort);
        return new IWhatsappGroupssHttpResponse(200, this.i18n.t('translation.whatsapp-groupss.whatsapp-groupss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.whatsapp-groupss.error-finding-whatsapp-groupss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IWhatsappGroupsHttpResponse> {
    try {
      const whatsappGroups = await this.whatsappGroupsRepository.findById(id, workspace);
      if (!whatsappGroups) {
        throw new NotFoundException(this.i18n.t('translation.whatsapp-groupss.whatsapp-groups-not-found', { lang }));
      }
      return new IWhatsappGroupsHttpResponse(200, this.i18n.t('translation.whatsapp-groupss.whatsapp-groups-found', { lang }), whatsappGroups);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.whatsapp-groupss.error-finding-whatsapp-groups', { lang }));
    }
  }

  async update(id: string, whatsappGroupsDto: UpdateWhatsappGroupsDto, workspace: string, userId: string, lang: string): Promise<IWhatsappGroupsHttpResponse> {
    try {
      const whatsappGroups = await this.whatsappGroupsRepository.update(id, whatsappGroupsDto, workspace);
      return new IWhatsappGroupsHttpResponse(200, this.i18n.t('translation.whatsapp-groupss.whatsapp-groups-updated', { lang }), whatsappGroups);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.whatsapp-groupss.whatsapp-groups-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.whatsapp-groupss.error-updating-whatsapp-groups', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.whatsappGroupsRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.whatsapp-groupss.whatsapp-groups-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.whatsapp-groupss.whatsapp-groups-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.whatsapp-groupss.error-deleting-whatsapp-groups', { lang }));
    }
  }
}