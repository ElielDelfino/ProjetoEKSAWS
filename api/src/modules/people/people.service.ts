import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { PeopleRepository } from "./repositories/people.repository.interface";
import { CreatePeopleDto, UpdatePeopleDto, PeopleResponseDto, PeopleFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IPeopleHttpResponse, IPeoplesHttpResponse, IPeoplePaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class PeopleService {
  constructor(
    @Inject('PeopleRepository')
    private readonly peopleRepository: PeopleRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(peopleDto: CreatePeopleDto, workspace: string, createdBy: string, lang: string): Promise<IPeopleHttpResponse> {
    try {
      const people = await this.peopleRepository.create(peopleDto, workspace, createdBy);
      return new IPeopleHttpResponse(201, this.i18n.t('translation.peoples.people-created', { lang }), people);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.peoples.error-creating-people', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IPeoplePaginatedHttpResponse | IPeoplesHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.peopleRepository.findAll(workspace, page, limit, filters, sort);
        return new IPeoplePaginatedHttpResponse(200, this.i18n.t('translation.peoples.peoples-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.peopleRepository.findAll(workspace, null, null, filters, sort);
        return new IPeoplesHttpResponse(200, this.i18n.t('translation.peoples.peoples-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.peoples.error-finding-peoples', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IPeopleHttpResponse> {
    try {
      const people = await this.peopleRepository.findById(id, workspace);
      if (!people) {
        throw new NotFoundException(this.i18n.t('translation.peoples.people-not-found', { lang }));
      }
      return new IPeopleHttpResponse(200, this.i18n.t('translation.peoples.people-found', { lang }), people);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.peoples.error-finding-people', { lang }));
    }
  }

  async update(id: string, peopleDto: UpdatePeopleDto, workspace: string, userId: string, lang: string): Promise<IPeopleHttpResponse> {
    try {
      const people = await this.peopleRepository.update(id, peopleDto, workspace);
      return new IPeopleHttpResponse(200, this.i18n.t('translation.peoples.people-updated', { lang }), people);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.peoples.people-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.peoples.error-updating-people', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.peopleRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.peoples.people-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.peoples.people-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.peoples.error-deleting-people', { lang }));
    }
  }
}