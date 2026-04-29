import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { SkillsRepository } from "./repositories/skills.repository.interface";
import { CreateSkillsDto, UpdateSkillsDto, SkillsResponseDto, SkillsFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { ISkillsHttpResponse, ISkillssHttpResponse, ISkillsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class SkillsService {
  constructor(
    @Inject('SkillsRepository')
    private readonly skillsRepository: SkillsRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(skillsDto: CreateSkillsDto, workspace: string, createdBy: string, lang: string): Promise<ISkillsHttpResponse> {
    try {
      const skills = await this.skillsRepository.create(skillsDto, workspace, createdBy);
      return new ISkillsHttpResponse(201, this.i18n.t('translation.skillss.skills-created', { lang }), skills);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.skillss.error-creating-skills', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<ISkillsPaginatedHttpResponse | ISkillssHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.skillsRepository.findAll(workspace, page, limit, filters, sort);
        return new ISkillsPaginatedHttpResponse(200, this.i18n.t('translation.skillss.skillss-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.skillsRepository.findAll(workspace, null, null, filters, sort);
        return new ISkillssHttpResponse(200, this.i18n.t('translation.skillss.skillss-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.skillss.error-finding-skillss', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<ISkillsHttpResponse> {
    try {
      const skills = await this.skillsRepository.findById(id, workspace);
      if (!skills) {
        throw new NotFoundException(this.i18n.t('translation.skillss.skills-not-found', { lang }));
      }
      return new ISkillsHttpResponse(200, this.i18n.t('translation.skillss.skills-found', { lang }), skills);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.skillss.error-finding-skills', { lang }));
    }
  }

  async update(id: string, skillsDto: UpdateSkillsDto, workspace: string, userId: string, lang: string): Promise<ISkillsHttpResponse> {
    try {
      const skills = await this.skillsRepository.update(id, skillsDto, workspace);
      return new ISkillsHttpResponse(200, this.i18n.t('translation.skillss.skills-updated', { lang }), skills);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.skillss.skills-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.skillss.error-updating-skills', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.skillsRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.skillss.skills-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.skillss.skills-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.skillss.error-deleting-skills', { lang }));
    }
  }
}