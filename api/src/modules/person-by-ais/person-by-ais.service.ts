import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { PersonByAisRepository } from "./repositories/person-by-ais.repository.interface";
import { CreatePersonByAisDto, UpdatePersonByAisDto, PersonByAisResponseDto, PersonByAisFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IPersonByAisHttpResponse, IPersonByAissHttpResponse, IPersonByAisPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class PersonByAisService {
  constructor(
    @Inject('PersonByAisRepository')
    private readonly personByAisRepository: PersonByAisRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(personByAisDto: CreatePersonByAisDto, workspace: string, createdBy: string, lang: string): Promise<IPersonByAisHttpResponse> {
    try {
      const personByAis = await this.personByAisRepository.create(personByAisDto, workspace, createdBy);
      return new IPersonByAisHttpResponse(201, this.i18n.t('translation.person-by-aiss.person-by-ais-created', { lang }), personByAis);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.person-by-aiss.error-creating-person-by-ais', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IPersonByAisPaginatedHttpResponse | IPersonByAissHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.personByAisRepository.findAll(workspace, page, limit, filters, sort);
        return new IPersonByAisPaginatedHttpResponse(200, this.i18n.t('translation.person-by-aiss.person-by-aiss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.personByAisRepository.findAll(workspace, null, null, filters, sort);
        return new IPersonByAissHttpResponse(200, this.i18n.t('translation.person-by-aiss.person-by-aiss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.person-by-aiss.error-finding-person-by-aiss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IPersonByAisHttpResponse> {
    try {
      const personByAis = await this.personByAisRepository.findById(id, workspace);
      if (!personByAis) {
        throw new NotFoundException(this.i18n.t('translation.person-by-aiss.person-by-ais-not-found', { lang }));
      }
      return new IPersonByAisHttpResponse(200, this.i18n.t('translation.person-by-aiss.person-by-ais-found', { lang }), personByAis);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.person-by-aiss.error-finding-person-by-ais', { lang }));
    }
  }

  async update(id: string, personByAisDto: UpdatePersonByAisDto, workspace: string, userId: string, lang: string): Promise<IPersonByAisHttpResponse> {
    try {
      const personByAis = await this.personByAisRepository.update(id, personByAisDto, workspace);
      return new IPersonByAisHttpResponse(200, this.i18n.t('translation.person-by-aiss.person-by-ais-updated', { lang }), personByAis);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.person-by-aiss.person-by-ais-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.person-by-aiss.error-updating-person-by-ais', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.personByAisRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.person-by-aiss.person-by-ais-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.person-by-aiss.person-by-ais-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.person-by-aiss.error-deleting-person-by-ais', { lang }));
    }
  }
}