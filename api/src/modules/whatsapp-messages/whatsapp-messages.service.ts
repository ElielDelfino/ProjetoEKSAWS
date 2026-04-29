import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { WhatsappMessagesRepository } from "./repositories/whatsapp-messages.repository.interface";
import { CreateWhatsappMessagesDto, UpdateWhatsappMessagesDto, WhatsappMessagesResponseDto, WhatsappMessagesFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IWhatsappMessagesHttpResponse, IWhatsappMessagessHttpResponse, IWhatsappMessagesPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class WhatsappMessagesService {
  constructor(
    @Inject('WhatsappMessagesRepository')
    private readonly whatsappMessagesRepository: WhatsappMessagesRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(whatsappMessagesDto: CreateWhatsappMessagesDto, workspace: string, createdBy: string, lang: string): Promise<IWhatsappMessagesHttpResponse> {
    try {
      const whatsappMessages = await this.whatsappMessagesRepository.create(whatsappMessagesDto, workspace, createdBy);
      return new IWhatsappMessagesHttpResponse(201, this.i18n.t('translation.whatsapp-messagess.whatsapp-messages-created', { lang }), whatsappMessages);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.whatsapp-messagess.error-creating-whatsapp-messages', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IWhatsappMessagesPaginatedHttpResponse | IWhatsappMessagessHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.whatsappMessagesRepository.findAll(workspace, page, limit, filters, sort);
        return new IWhatsappMessagesPaginatedHttpResponse(200, this.i18n.t('translation.whatsapp-messagess.whatsapp-messagess-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.whatsappMessagesRepository.findAll(workspace, null, null, filters, sort);
        return new IWhatsappMessagessHttpResponse(200, this.i18n.t('translation.whatsapp-messagess.whatsapp-messagess-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.whatsapp-messagess.error-finding-whatsapp-messagess', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IWhatsappMessagesHttpResponse> {
    try {
      const whatsappMessages = await this.whatsappMessagesRepository.findById(id, workspace);
      if (!whatsappMessages) {
        throw new NotFoundException(this.i18n.t('translation.whatsapp-messagess.whatsapp-messages-not-found', { lang }));
      }
      return new IWhatsappMessagesHttpResponse(200, this.i18n.t('translation.whatsapp-messagess.whatsapp-messages-found', { lang }), whatsappMessages);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.whatsapp-messagess.error-finding-whatsapp-messages', { lang }));
    }
  }

  async update(id: string, whatsappMessagesDto: UpdateWhatsappMessagesDto, workspace: string, userId: string, lang: string): Promise<IWhatsappMessagesHttpResponse> {
    try {
      const whatsappMessages = await this.whatsappMessagesRepository.update(id, whatsappMessagesDto, workspace);
      return new IWhatsappMessagesHttpResponse(200, this.i18n.t('translation.whatsapp-messagess.whatsapp-messages-updated', { lang }), whatsappMessages);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.whatsapp-messagess.whatsapp-messages-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.whatsapp-messagess.error-updating-whatsapp-messages', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.whatsappMessagesRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.whatsapp-messagess.whatsapp-messages-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.whatsapp-messagess.whatsapp-messages-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.whatsapp-messagess.error-deleting-whatsapp-messages', { lang }));
    }
  }
}