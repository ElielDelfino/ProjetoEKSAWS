import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { BankAccountsRepository } from "./repositories/bank-accounts.repository.interface";
import { CreateBankAccountsDto, UpdateBankAccountsDto, BankAccountsResponseDto, BankAccountsFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IBankAccountsHttpResponse, IBankAccountssHttpResponse, IBankAccountsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class BankAccountsService {
  constructor(
    @Inject('BankAccountsRepository')
    private readonly bankAccountsRepository: BankAccountsRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(bankAccountsDto: CreateBankAccountsDto, workspace: string, createdBy: string, lang: string): Promise<IBankAccountsHttpResponse> {
    try {
      const bankAccounts = await this.bankAccountsRepository.create(bankAccountsDto, workspace, createdBy);
      return new IBankAccountsHttpResponse(201, this.i18n.t('translation.bank-accountss.bank-accounts-created', { lang }), bankAccounts);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.bank-accountss.error-creating-bank-accounts', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IBankAccountsPaginatedHttpResponse | IBankAccountssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.bankAccountsRepository.findAll(workspace, page, limit, filters, sort);
        return new IBankAccountsPaginatedHttpResponse(200, this.i18n.t('translation.bank-accountss.bank-accountss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.bankAccountsRepository.findAll(workspace, null, null, filters, sort);
        return new IBankAccountssHttpResponse(200, this.i18n.t('translation.bank-accountss.bank-accountss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.bank-accountss.error-finding-bank-accountss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IBankAccountsHttpResponse> {
    try {
      const bankAccounts = await this.bankAccountsRepository.findById(id, workspace);
      if (!bankAccounts) {
        throw new NotFoundException(this.i18n.t('translation.bank-accountss.bank-accounts-not-found', { lang }));
      }
      return new IBankAccountsHttpResponse(200, this.i18n.t('translation.bank-accountss.bank-accounts-found', { lang }), bankAccounts);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.bank-accountss.error-finding-bank-accounts', { lang }));
    }
  }

  async update(id: string, bankAccountsDto: UpdateBankAccountsDto, workspace: string, userId: string, lang: string): Promise<IBankAccountsHttpResponse> {
    try {
      const bankAccounts = await this.bankAccountsRepository.update(id, bankAccountsDto, workspace);
      return new IBankAccountsHttpResponse(200, this.i18n.t('translation.bank-accountss.bank-accounts-updated', { lang }), bankAccounts);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.bank-accountss.bank-accounts-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.bank-accountss.error-updating-bank-accounts', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.bankAccountsRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.bank-accountss.bank-accounts-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.bank-accountss.bank-accounts-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.bank-accountss.error-deleting-bank-accounts', { lang }));
    }
  }
}