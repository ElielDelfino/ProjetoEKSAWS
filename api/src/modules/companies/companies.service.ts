import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { CompaniesRepository } from "./repositories/companies.repository.interface";
import { CreateCompaniesDto, UpdateCompaniesDto, CompaniesResponseDto, CompaniesFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { ICompaniesHttpResponse, ICompaniessHttpResponse, ICompaniesPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class CompaniesService {
  constructor(
    @Inject('CompaniesRepository')
    private readonly companiesRepository: CompaniesRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(companiesDto: CreateCompaniesDto, workspace: string, createdBy: string, lang: string): Promise<ICompaniesHttpResponse> {
    try {
      const companies = await this.companiesRepository.create(companiesDto, workspace, createdBy);
      return new ICompaniesHttpResponse(201, this.i18n.t('translation.companiess.companies-created', { lang }), companies);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.companiess.error-creating-companies', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<ICompaniesPaginatedHttpResponse | ICompaniessHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.companiesRepository.findAll(workspace, page, limit, filters, sort);
        return new ICompaniesPaginatedHttpResponse(200, this.i18n.t('translation.companiess.companiess-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.companiesRepository.findAll(workspace, null, null, filters, sort);
        return new ICompaniessHttpResponse(200, this.i18n.t('translation.companiess.companiess-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.companiess.error-finding-companiess', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<ICompaniesHttpResponse> {
    try {
      const companies = await this.companiesRepository.findById(id, workspace);
      if (!companies) {
        throw new NotFoundException(this.i18n.t('translation.companiess.companies-not-found', { lang }));
      }
      return new ICompaniesHttpResponse(200, this.i18n.t('translation.companiess.companies-found', { lang }), companies);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.companiess.error-finding-companies', { lang }));
    }
  }

  async update(id: string, companiesDto: UpdateCompaniesDto, workspace: string, userId: string, lang: string): Promise<ICompaniesHttpResponse> {
    try {
      const companies = await this.companiesRepository.update(id, companiesDto, workspace);
      return new ICompaniesHttpResponse(200, this.i18n.t('translation.companiess.companies-updated', { lang }), companies);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.companiess.companies-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.companiess.error-updating-companies', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.companiesRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.companiess.companies-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.companiess.companies-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.companiess.error-deleting-companies', { lang }));
    }
  }
}