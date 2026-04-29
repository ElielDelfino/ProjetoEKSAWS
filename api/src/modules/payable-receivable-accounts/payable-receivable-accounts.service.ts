import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { PayableReceivableAccountsRepository } from "./repositories/payable-receivable-accounts.repository.interface";
import { CreatePayableReceivableAccountsDto, UpdatePayableReceivableAccountsDto, PayableReceivableAccountsResponseDto, PayableReceivableAccountsFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IPayableReceivableAccountsHttpResponse, IPayableReceivableAccountssHttpResponse, IPayableReceivableAccountsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class PayableReceivableAccountsService {
  constructor(
    @Inject('PayableReceivableAccountsRepository')
    private readonly payableReceivableAccountsRepository: PayableReceivableAccountsRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(payableReceivableAccountsDto: CreatePayableReceivableAccountsDto, workspace: string, createdBy: string, lang: string): Promise<IPayableReceivableAccountsHttpResponse> {
    try {
      const payableReceivableAccounts = await this.payableReceivableAccountsRepository.create(payableReceivableAccountsDto, workspace, createdBy);
      return new IPayableReceivableAccountsHttpResponse(201, this.i18n.t('translation.payable-receivable-accountss.payable-receivable-accounts-created', { lang }), payableReceivableAccounts);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.payable-receivable-accountss.error-creating-payable-receivable-accounts', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IPayableReceivableAccountsPaginatedHttpResponse | IPayableReceivableAccountssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.payableReceivableAccountsRepository.findAll(workspace, page, limit, filters, sort);
        return new IPayableReceivableAccountsPaginatedHttpResponse(200, this.i18n.t('translation.payable-receivable-accountss.payable-receivable-accountss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.payableReceivableAccountsRepository.findAll(workspace, null, null, filters, sort);
        return new IPayableReceivableAccountssHttpResponse(200, this.i18n.t('translation.payable-receivable-accountss.payable-receivable-accountss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.payable-receivable-accountss.error-finding-payable-receivable-accountss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IPayableReceivableAccountsHttpResponse> {
    try {
      const payableReceivableAccounts = await this.payableReceivableAccountsRepository.findById(id, workspace);
      if (!payableReceivableAccounts) {
        throw new NotFoundException(this.i18n.t('translation.payable-receivable-accountss.payable-receivable-accounts-not-found', { lang }));
      }
      return new IPayableReceivableAccountsHttpResponse(200, this.i18n.t('translation.payable-receivable-accountss.payable-receivable-accounts-found', { lang }), payableReceivableAccounts);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.payable-receivable-accountss.error-finding-payable-receivable-accounts', { lang }));
    }
  }

  async update(id: string, payableReceivableAccountsDto: UpdatePayableReceivableAccountsDto, workspace: string, userId: string, lang: string): Promise<IPayableReceivableAccountsHttpResponse> {
    try {
      const payableReceivableAccounts = await this.payableReceivableAccountsRepository.update(id, payableReceivableAccountsDto, workspace);
      return new IPayableReceivableAccountsHttpResponse(200, this.i18n.t('translation.payable-receivable-accountss.payable-receivable-accounts-updated', { lang }), payableReceivableAccounts);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.payable-receivable-accountss.payable-receivable-accounts-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.payable-receivable-accountss.error-updating-payable-receivable-accounts', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.payableReceivableAccountsRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.payable-receivable-accountss.payable-receivable-accounts-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.payable-receivable-accountss.payable-receivable-accounts-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.payable-receivable-accountss.error-deleting-payable-receivable-accounts', { lang }));
    }
  }
}