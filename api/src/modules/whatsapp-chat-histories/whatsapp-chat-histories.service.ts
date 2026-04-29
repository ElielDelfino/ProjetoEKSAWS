import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { WhatsappChatHistoriesRepository } from "./repositories/whatsapp-chat-histories.repository.interface";
import { CreateWhatsappChatHistoriesDto, UpdateWhatsappChatHistoriesDto, WhatsappChatHistoriesResponseDto, WhatsappChatHistoriesFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IWhatsappChatHistoriesHttpResponse, IWhatsappChatHistoriessHttpResponse, IWhatsappChatHistoriesPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class WhatsappChatHistoriesService {
  constructor(
    @Inject('WhatsappChatHistoriesRepository')
    private readonly whatsappChatHistoriesRepository: WhatsappChatHistoriesRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(whatsappChatHistoriesDto: CreateWhatsappChatHistoriesDto, workspace: string, createdBy: string, lang: string): Promise<IWhatsappChatHistoriesHttpResponse> {
    try {
      const whatsappChatHistories = await this.whatsappChatHistoriesRepository.create(whatsappChatHistoriesDto, workspace, createdBy);
      return new IWhatsappChatHistoriesHttpResponse(201, this.i18n.t('translation.whatsapp-chat-historiess.whatsapp-chat-histories-created', { lang }), whatsappChatHistories);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.whatsapp-chat-historiess.error-creating-whatsapp-chat-histories', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IWhatsappChatHistoriesPaginatedHttpResponse | IWhatsappChatHistoriessHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.whatsappChatHistoriesRepository.findAll(workspace, page, limit, filters, sort);
        return new IWhatsappChatHistoriesPaginatedHttpResponse(200, this.i18n.t('translation.whatsapp-chat-historiess.whatsapp-chat-historiess-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.whatsappChatHistoriesRepository.findAll(workspace, null, null, filters, sort);
        return new IWhatsappChatHistoriessHttpResponse(200, this.i18n.t('translation.whatsapp-chat-historiess.whatsapp-chat-historiess-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.whatsapp-chat-historiess.error-finding-whatsapp-chat-historiess', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IWhatsappChatHistoriesHttpResponse> {
    try {
      const whatsappChatHistories = await this.whatsappChatHistoriesRepository.findById(id, workspace);
      if (!whatsappChatHistories) {
        throw new NotFoundException(this.i18n.t('translation.whatsapp-chat-historiess.whatsapp-chat-histories-not-found', { lang }));
      }
      return new IWhatsappChatHistoriesHttpResponse(200, this.i18n.t('translation.whatsapp-chat-historiess.whatsapp-chat-histories-found', { lang }), whatsappChatHistories);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.whatsapp-chat-historiess.error-finding-whatsapp-chat-histories', { lang }));
    }
  }

  async update(id: string, whatsappChatHistoriesDto: UpdateWhatsappChatHistoriesDto, workspace: string, userId: string, lang: string): Promise<IWhatsappChatHistoriesHttpResponse> {
    try {
      const whatsappChatHistories = await this.whatsappChatHistoriesRepository.update(id, whatsappChatHistoriesDto, workspace);
      return new IWhatsappChatHistoriesHttpResponse(200, this.i18n.t('translation.whatsapp-chat-historiess.whatsapp-chat-histories-updated', { lang }), whatsappChatHistories);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.whatsapp-chat-historiess.whatsapp-chat-histories-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.whatsapp-chat-historiess.error-updating-whatsapp-chat-histories', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.whatsappChatHistoriesRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.whatsapp-chat-historiess.whatsapp-chat-histories-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.whatsapp-chat-historiess.whatsapp-chat-histories-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.whatsapp-chat-historiess.error-deleting-whatsapp-chat-histories', { lang }));
    }
  }
}