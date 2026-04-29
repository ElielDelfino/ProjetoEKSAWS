import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { CrmPeopleRepository } from "./repositories/crm-people.repository.interface";
import { CreateCrmPeopleDto, UpdateCrmPeopleDto, CrmPeopleResponseDto, CrmPeopleFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { ICrmPeopleHttpResponse, ICrmPeoplesHttpResponse, ICrmPeoplePaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class CrmPeopleService {
  constructor(
    @Inject('CrmPeopleRepository')
    private readonly crmPeopleRepository: CrmPeopleRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(crmPeopleDto: CreateCrmPeopleDto, workspace: string, createdBy: string, lang: string): Promise<ICrmPeopleHttpResponse> {
    try {
      const crmPeople = await this.crmPeopleRepository.create(crmPeopleDto, workspace, createdBy);
      return new ICrmPeopleHttpResponse(201, this.i18n.t('translation.crm-peoples.crm-people-created', { lang }), crmPeople);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.crm-peoples.error-creating-crm-people', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<ICrmPeoplePaginatedHttpResponse | ICrmPeoplesHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.crmPeopleRepository.findAll(workspace, page, limit, filters, sort);
        return new ICrmPeoplePaginatedHttpResponse(200, this.i18n.t('translation.crm-peoples.crm-peoples-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.crmPeopleRepository.findAll(workspace, null, null, filters, sort);
        return new ICrmPeoplesHttpResponse(200, this.i18n.t('translation.crm-peoples.crm-peoples-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.crm-peoples.error-finding-crm-peoples', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<ICrmPeopleHttpResponse> {
    try {
      const crmPeople = await this.crmPeopleRepository.findById(id, workspace);
      if (!crmPeople) {
        throw new NotFoundException(this.i18n.t('translation.crm-peoples.crm-people-not-found', { lang }));
      }
      return new ICrmPeopleHttpResponse(200, this.i18n.t('translation.crm-peoples.crm-people-found', { lang }), crmPeople);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.crm-peoples.error-finding-crm-people', { lang }));
    }
  }

  async update(id: string, crmPeopleDto: UpdateCrmPeopleDto, workspace: string, userId: string, lang: string): Promise<ICrmPeopleHttpResponse> {
    try {
      const crmPeople = await this.crmPeopleRepository.update(id, crmPeopleDto, workspace);
      return new ICrmPeopleHttpResponse(200, this.i18n.t('translation.crm-peoples.crm-people-updated', { lang }), crmPeople);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.crm-peoples.crm-people-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.crm-peoples.error-updating-crm-people', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.crmPeopleRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.crm-peoples.crm-people-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.crm-peoples.crm-people-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.crm-peoples.error-deleting-crm-people', { lang }));
    }
  }
}