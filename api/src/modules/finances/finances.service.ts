import { BadRequestException, Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { FinancesRepository } from "./repositories/finances.repository.interface";
import { CreateFinancesDto, UpdateFinancesDto, FinancesResponseDto, FinancesFilterDto } from "./dto";
import { I18nService } from "nestjs-i18n";
import { IFinancesHttpResponse, IFinancessHttpResponse, IFinancesPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";

@Injectable()
export class FinancesService {
  constructor(
    @Inject('FinancesRepository')
    private readonly financesRepository: FinancesRepository,
    private readonly i18n: I18nService,
  ) {}

  async create(financesDto: CreateFinancesDto, workspace: string, createdBy: string, lang: string): Promise<IFinancesHttpResponse> {
    try {
      const finances = await this.financesRepository.create(financesDto, workspace, createdBy);
      return new IFinancesHttpResponse(201, this.i18n.t('translation.financess.finances-created', { lang }), finances);
    } catch (error) {
      console.error(error);
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      throw new BadRequestException(this.i18n.t('translation.financess.error-creating-finances', { lang }));
    }
  }

  async findAll(workspace: string | null, lang: string, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<IFinancesPaginatedHttpResponse | IFinancessHttpResponse> {
    try {
      if (page !== undefined && limit !== undefined) {
        const result = await this.financesRepository.findAll(workspace, page, limit, filters, sort);
        return new IFinancesPaginatedHttpResponse(200, this.i18n.t('translation.financess.financess-found', { lang }), result.data, result.total, page, limit);
      } else {
        const result = await this.financesRepository.findAll(workspace, null, null, filters, sort);
        return new IFinancessHttpResponse(200, this.i18n.t('translation.financess.financess-found', { lang }), result.data);
      }
    } catch (error) {
      throw new BadRequestException(this.i18n.t('translation.financess.error-finding-financess', { lang }));
    }
  }
  
  async findById(id: string, workspace: string | null, lang: string): Promise<IFinancesHttpResponse> {
    try {
      const finances = await this.financesRepository.findById(id, workspace);
      if (!finances) {
        throw new NotFoundException(this.i18n.t('translation.financess.finances-not-found', { lang }));
      }
      return new IFinancesHttpResponse(200, this.i18n.t('translation.financess.finances-found', { lang }), finances);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(this.i18n.t('translation.financess.error-finding-finances', { lang }));
    }
  }

  async update(id: string, financesDto: UpdateFinancesDto, workspace: string, userId: string, lang: string): Promise<IFinancesHttpResponse> {
    try {
      const finances = await this.financesRepository.update(id, financesDto, workspace);
      return new IFinancesHttpResponse(200, this.i18n.t('translation.financess.finances-updated', { lang }), finances);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message && error.message.includes('must be unique')) {
        throw new BadRequestException(error.message);
      }
      if (error.message && error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.financess.finances-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.financess.error-updating-finances', { lang }));
    }
  }

  async delete(id: string, workspace: string, userId: string, lang: string): Promise<IHttpResponse> {
    try {
      await this.financesRepository.delete(id, workspace);
      return new IHttpResponse(204, this.i18n.t('translation.financess.finances-deleted', { lang }));
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error.message.includes('not found')) {
        throw new NotFoundException(this.i18n.t('translation.financess.finances-not-found', { lang }));
      }
      throw new BadRequestException(this.i18n.t('translation.financess.error-deleting-finances', { lang }));
    }
  }
}