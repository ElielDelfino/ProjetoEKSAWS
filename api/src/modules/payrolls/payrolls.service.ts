import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { PayrollsRepository } from "./repositories/payrolls.repository.interface";
import { CreatePayrollsDto, UpdatePayrollsDto, PayrollsResponseDto, PayrollsFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IPayrollsHttpResponse, IPayrollssHttpResponse, IPayrollsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class PayrollsService {
  constructor(
    @Inject('PayrollsRepository')
    private readonly payrollsRepository: PayrollsRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(payrollsDto: CreatePayrollsDto, workspace: string, createdBy: string, lang: string): Promise<IPayrollsHttpResponse> {
    try {
      const payrolls = await this.payrollsRepository.create(payrollsDto, workspace, createdBy);
      return new IPayrollsHttpResponse(201, this.i18n.t('translation.payrollss.payrolls-created', { lang }), payrolls);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.payrollss.error-creating-payrolls', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IPayrollsPaginatedHttpResponse | IPayrollssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.payrollsRepository.findAll(workspace, page, limit, filters, sort);
        return new IPayrollsPaginatedHttpResponse(200, this.i18n.t('translation.payrollss.payrollss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.payrollsRepository.findAll(workspace, null, null, filters, sort);
        return new IPayrollssHttpResponse(200, this.i18n.t('translation.payrollss.payrollss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.payrollss.error-finding-payrollss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IPayrollsHttpResponse> {
    try {
      const payrolls = await this.payrollsRepository.findById(id, workspace);
      if (!payrolls) {
        throw new NotFoundException(this.i18n.t('translation.payrollss.payrolls-not-found', { lang }));
      }
      return new IPayrollsHttpResponse(200, this.i18n.t('translation.payrollss.payrolls-found', { lang }), payrolls);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.payrollss.error-finding-payrolls', { lang }));
    }
  }

  async update(id: string, payrollsDto: UpdatePayrollsDto, workspace: string, userId: string, lang: string): Promise<IPayrollsHttpResponse> {
    try {
      const payrolls = await this.payrollsRepository.update(id, payrollsDto, workspace);
      return new IPayrollsHttpResponse(200, this.i18n.t('translation.payrollss.payrolls-updated', { lang }), payrolls);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.payrollss.payrolls-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.payrollss.error-updating-payrolls', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.payrollsRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.payrollss.payrolls-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.payrollss.payrolls-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.payrollss.error-deleting-payrolls', { lang }));
    }
  }
}