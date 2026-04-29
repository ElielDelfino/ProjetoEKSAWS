import { Body, Controller, Delete, Get, HttpCode, Post, Put, Req, UseGuards, Param, Query, UploadedFile, UseInterceptors, UploadedFiles } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiSecurity, ApiTags, ApiQuery, ApiConsumes, ApiBody, ApiParam } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { FinancialCategoriesService } from "./financial-categories.service";
import { AuthGuard } from "@nestjs/passport";
import { I18nLang } from "nestjs-i18n";
import { CreateFinancialCategoriesDto, UpdateFinancialCategoriesDto, FinancialCategoriesFilterDto } from "./dto";
import { IFinancialCategoriesHttpResponse, IFinancialCategoriessHttpResponse, IFinancialCategoriesPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { getUploadService } from "src/utils/upload.utils";
import { STORAGE } from "src/common/constants/storage.constant";
import { ConfigService } from "@nestjs/config";
import { UploadServiceInterface } from "src/common/services/upload/upload-service.interface";

@ApiTags('FinancialCategories')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('/financial-categories')
export class FinancialCategoriesController {
  private readonly uploadService: UploadServiceInterface;

  constructor(
    private readonly financialCategoriesService: FinancialCategoriesService,
    private readonly configService: ConfigService,
  ) {
    const UploadServiceClass = getUploadService(STORAGE);
    this.uploadService = new UploadServiceClass(this.configService);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Create a new financial-categories' })
  @ApiResponse({ status: 201, description: 'FinancialCategories created successfully', type: IFinancialCategoriesHttpResponse })
  async create(
    @Req() req: any,
    @Body() body: CreateFinancialCategoriesDto,
    @I18nLang() lang?: string
  ): Promise<IFinancialCategoriesHttpResponse> {
    const workspaceId = body.workspaceId || req.user.workspaceId;
    const createdBy = body.createdBy || req.user.userId;
    
    return this.financialCategoriesService.create(body, workspaceId, createdBy, lang);
  }

  @Get('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get all financial-categoriess from workspace' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'filters', required: false, type: String, description: 'Filters with or and and conditions. Format: {"or": [{"field": "name", "value": "test"}], "and": [{"field": "status", "value": "active"}]}' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDir', required: false, type: String, description: 'Sort direction (asc or desc)', enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'FinancialCategories retrieved successfully', type: IFinancialCategoriesPaginatedHttpResponse })
  async findAll(
    @Req() req: any,
    @Query() query: FinancialCategoriesFilterDto,
    @I18nLang() lang?: string
  ): Promise<IFinancialCategoriesPaginatedHttpResponse | IFinancialCategoriessHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const sort = query.sortBy && query.sortDir ? { field: query.sortBy, direction: query.sortDir } : undefined;
    return this.financialCategoriesService.findAll(workspaceId, lang, query.page, query.limit, query.filters, sort);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get financial-categories by ID' })
  @ApiResponse({ status: 200, description: 'FinancialCategories retrieved successfully', type: IFinancialCategoriesHttpResponse })
  async findById(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IFinancialCategoriesHttpResponse> {
    const workspaceId = req.user.workspaceId;
    return this.financialCategoriesService.findById(id, workspaceId, lang);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Update financial-categories by ID' })
  @ApiResponse({ status: 200, description: 'FinancialCategories updated successfully', type: IFinancialCategoriesHttpResponse })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be financial-categories creator or workspace owner' })
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: UpdateFinancialCategoriesDto,
    @I18nLang() lang?: string
  ): Promise<IFinancialCategoriesHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.financialCategoriesService.update(id, body, workspaceId, userId, lang);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Delete financial-categories by ID' })
  @ApiResponse({ status: 204, description: 'FinancialCategories deleted successfully' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be financial-categories creator or workspace owner' })
  async delete(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.financialCategoriesService.delete(id, workspaceId, userId, lang);
  }

}