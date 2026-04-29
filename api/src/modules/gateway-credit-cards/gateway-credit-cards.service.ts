import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { GatewayCreditCardsRepository } from "./repositories/gateway-credit-cards.repository.interface";
import { CreateGatewayCreditCardsDto, UpdateGatewayCreditCardsDto, GatewayCreditCardsResponseDto, GatewayCreditCardsFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IGatewayCreditCardsHttpResponse, IGatewayCreditCardssHttpResponse, IGatewayCreditCardsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class GatewayCreditCardsService {
  constructor(
    @Inject('GatewayCreditCardsRepository')
    private readonly gatewayCreditCardsRepository: GatewayCreditCardsRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(gatewayCreditCardsDto: CreateGatewayCreditCardsDto, workspace: string, createdBy: string, lang: string): Promise<IGatewayCreditCardsHttpResponse> {
    try {
      const gatewayCreditCards = await this.gatewayCreditCardsRepository.create(gatewayCreditCardsDto, workspace, createdBy);
      return new IGatewayCreditCardsHttpResponse(201, this.i18n.t('translation.gateway-credit-cardss.gateway-credit-cards-created', { lang }), gatewayCreditCards);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.gateway-credit-cardss.error-creating-gateway-credit-cards', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IGatewayCreditCardsPaginatedHttpResponse | IGatewayCreditCardssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.gatewayCreditCardsRepository.findAll(workspace, page, limit, filters, sort);
        return new IGatewayCreditCardsPaginatedHttpResponse(200, this.i18n.t('translation.gateway-credit-cardss.gateway-credit-cardss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.gatewayCreditCardsRepository.findAll(workspace, null, null, filters, sort);
        return new IGatewayCreditCardssHttpResponse(200, this.i18n.t('translation.gateway-credit-cardss.gateway-credit-cardss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.gateway-credit-cardss.error-finding-gateway-credit-cardss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IGatewayCreditCardsHttpResponse> {
    try {
      const gatewayCreditCards = await this.gatewayCreditCardsRepository.findById(id, workspace);
      if (!gatewayCreditCards) {
        throw new NotFoundException(this.i18n.t('translation.gateway-credit-cardss.gateway-credit-cards-not-found', { lang }));
      }
      return new IGatewayCreditCardsHttpResponse(200, this.i18n.t('translation.gateway-credit-cardss.gateway-credit-cards-found', { lang }), gatewayCreditCards);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.gateway-credit-cardss.error-finding-gateway-credit-cards', { lang }));
    }
  }

  async update(id: string, gatewayCreditCardsDto: UpdateGatewayCreditCardsDto, workspace: string, userId: string, lang: string): Promise<IGatewayCreditCardsHttpResponse> {
    try {
      const gatewayCreditCards = await this.gatewayCreditCardsRepository.update(id, gatewayCreditCardsDto, workspace);
      return new IGatewayCreditCardsHttpResponse(200, this.i18n.t('translation.gateway-credit-cardss.gateway-credit-cards-updated', { lang }), gatewayCreditCards);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.gateway-credit-cardss.gateway-credit-cards-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.gateway-credit-cardss.error-updating-gateway-credit-cards', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.gatewayCreditCardsRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.gateway-credit-cardss.gateway-credit-cards-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.gateway-credit-cardss.gateway-credit-cards-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.gateway-credit-cardss.error-deleting-gateway-credit-cards', { lang }));
    }
  }
}