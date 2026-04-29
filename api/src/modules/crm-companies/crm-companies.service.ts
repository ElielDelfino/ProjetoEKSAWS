import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { CrmCompaniesRepository } from "./repositories/crm-companies.repository.interface";
import { CreateCrmCompaniesDto, UpdateCrmCompaniesDto, CrmCompaniesResponseDto, CrmCompaniesFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { ICrmCompaniesHttpResponse, ICrmCompaniessHttpResponse, ICrmCompaniesPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class CrmCompaniesService {
  constructor(
    @Inject('CrmCompaniesRepository')
    private readonly crmCompaniesRepository: CrmCompaniesRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(crmCompaniesDto: CreateCrmCompaniesDto, workspace: string, createdBy: string, lang: string): Promise<ICrmCompaniesHttpResponse> {
    try {
      const crmCompanies = await this.crmCompaniesRepository.create(crmCompaniesDto, workspace, createdBy);
      return new ICrmCompaniesHttpResponse(201, this.i18n.t('translation.crm-companiess.crm-companies-created', { lang }), crmCompanies);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.crm-companiess.error-creating-crm-companies', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<ICrmCompaniesPaginatedHttpResponse | ICrmCompaniessHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.crmCompaniesRepository.findAll(workspace, page, limit, filters, sort);
        return new ICrmCompaniesPaginatedHttpResponse(200, this.i18n.t('translation.crm-companiess.crm-companiess-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.crmCompaniesRepository.findAll(workspace, null, null, filters, sort);
        return new ICrmCompaniessHttpResponse(200, this.i18n.t('translation.crm-companiess.crm-companiess-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.crm-companiess.error-finding-crm-companiess', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<ICrmCompaniesHttpResponse> {
    try {
      const crmCompanies = await this.crmCompaniesRepository.findById(id, workspace);
      if (!crmCompanies) {
        throw new NotFoundException(this.i18n.t('translation.crm-companiess.crm-companies-not-found', { lang }));
      }
      return new ICrmCompaniesHttpResponse(200, this.i18n.t('translation.crm-companiess.crm-companies-found', { lang }), crmCompanies);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.crm-companiess.error-finding-crm-companies', { lang }));
    }
  }

  async update(id: string, crmCompaniesDto: UpdateCrmCompaniesDto, workspace: string, userId: string, lang: string): Promise<ICrmCompaniesHttpResponse> {
    try {
      const crmCompanies = await this.crmCompaniesRepository.update(id, crmCompaniesDto, workspace);
      return new ICrmCompaniesHttpResponse(200, this.i18n.t('translation.crm-companiess.crm-companies-updated', { lang }), crmCompanies);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.crm-companiess.crm-companies-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.crm-companiess.error-updating-crm-companies', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.crmCompaniesRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.crm-companiess.crm-companies-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.crm-companiess.crm-companies-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.crm-companiess.error-deleting-crm-companies', { lang }));
    }
  }
}