import { Body, Controller, Delete, Get, HttpCode, Post, Put, Req, UseGuards, Param, Query, UploadedFile, UseInterceptors, UploadedFiles } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiSecurity, ApiTags, ApiQuery, ApiConsumes, ApiBody, ApiParam } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { CrmCompaniesService } from "./crm-companies.service";
import { AuthGuard } from "@nestjs/passport";
import { I18nLang } from "nestjs-i18n";
import { CreateCrmCompaniesDto, UpdateCrmCompaniesDto, CrmCompaniesFilterDto } from "./dto";
import { ICrmCompaniesHttpResponse, ICrmCompaniessHttpResponse, ICrmCompaniesPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { getUploadService } from "src/utils/upload.utils";
import { STORAGE } from "src/common/constants/storage.constant";
import { ConfigService } from "@nestjs/config";
import { UploadServiceInterface } from "src/common/services/upload/upload-service.interface";

@ApiTags('CrmCompanies')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('/crm-companies')
export class CrmCompaniesController {
  private readonly uploadService: UploadServiceInterface;

  constructor(
    private readonly crmCompaniesService: CrmCompaniesService,
    private readonly configService: ConfigService,
  ) {
    const UploadServiceClass = getUploadService(STORAGE);
    this.uploadService = new UploadServiceClass(this.configService);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Create a new crm-companies' })
  @ApiResponse({ status: 201, description: 'CrmCompanies created successfully', type: ICrmCompaniesHttpResponse })
  async create(
    @Req() req: any,
    @Body() body: CreateCrmCompaniesDto,
    @I18nLang() lang?: string
  ): Promise<ICrmCompaniesHttpResponse> {
    const workspaceId = body.workspaceId || req.user.workspaceId;
    const createdBy = body.createdBy || req.user.userId;
    
    return this.crmCompaniesService.create(body, workspaceId, createdBy, lang);
  }

  @Get('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get all crm-companiess from workspace' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'filters', required: false, type: String, description: 'Filters with or and and conditions. Format: {"or": [{"field": "name", "value": "test"}], "and": [{"field": "status", "value": "active"}]}' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDir', required: false, type: String, description: 'Sort direction (asc or desc)', enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'CrmCompanies retrieved successfully', type: ICrmCompaniesPaginatedHttpResponse })
  async findAll(
    @Req() req: any,
    @Query() query: CrmCompaniesFilterDto,
    @I18nLang() lang?: string
  ): Promise<ICrmCompaniesPaginatedHttpResponse | ICrmCompaniessHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const sort = query.sortBy && query.sortDir ? { field: query.sortBy, direction: query.sortDir } : undefined;
    return this.crmCompaniesService.findAll(workspaceId, lang, query.page, query.limit, query.filters, sort);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get crm-companies by ID' })
  @ApiResponse({ status: 200, description: 'CrmCompanies retrieved successfully', type: ICrmCompaniesHttpResponse })
  async findById(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<ICrmCompaniesHttpResponse> {
    const workspaceId = req.user.workspaceId;
    return this.crmCompaniesService.findById(id, workspaceId, lang);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Update crm-companies by ID' })
  @ApiResponse({ status: 200, description: 'CrmCompanies updated successfully', type: ICrmCompaniesHttpResponse })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be crm-companies creator or workspace owner' })
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: UpdateCrmCompaniesDto,
    @I18nLang() lang?: string
  ): Promise<ICrmCompaniesHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.crmCompaniesService.update(id, body, workspaceId, userId, lang);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Delete crm-companies by ID' })
  @ApiResponse({ status: 204, description: 'CrmCompanies deleted successfully' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be crm-companies creator or workspace owner' })
  async delete(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.crmCompaniesService.delete(id, workspaceId, userId, lang);
  }

}