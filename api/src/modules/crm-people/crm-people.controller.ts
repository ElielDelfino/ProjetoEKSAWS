import { Body, Controller, Delete, Get, HttpCode, Post, Put, Req, UseGuards, Param, Query, UploadedFile, UseInterceptors, UploadedFiles } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiSecurity, ApiTags, ApiQuery, ApiConsumes, ApiBody, ApiParam } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { CrmPeopleService } from "./crm-people.service";
import { AuthGuard } from "@nestjs/passport";
import { I18nLang } from "nestjs-i18n";
import { CreateCrmPeopleDto, UpdateCrmPeopleDto, CrmPeopleFilterDto } from "./dto";
import { ICrmPeopleHttpResponse, ICrmPeoplesHttpResponse, ICrmPeoplePaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { getUploadService } from "src/utils/upload.utils";
import { STORAGE } from "src/common/constants/storage.constant";
import { ConfigService } from "@nestjs/config";
import { UploadServiceInterface } from "src/common/services/upload/upload-service.interface";

@ApiTags('CrmPeople')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('/crm-people')
export class CrmPeopleController {
  private readonly uploadService: UploadServiceInterface;

  constructor(
    private readonly crmPeopleService: CrmPeopleService,
    private readonly configService: ConfigService,
  ) {
    const UploadServiceClass = getUploadService(STORAGE);
    this.uploadService = new UploadServiceClass(this.configService);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Create a new crm-people' })
  @ApiResponse({ status: 201, description: 'CrmPeople created successfully', type: ICrmPeopleHttpResponse })
  async create(
    @Req() req: any,
    @Body() body: CreateCrmPeopleDto,
    @I18nLang() lang?: string
  ): Promise<ICrmPeopleHttpResponse> {
    const workspaceId = body.workspaceId || req.user.workspaceId;
    const createdBy = body.createdBy || req.user.userId;
    
    return this.crmPeopleService.create(body, workspaceId, createdBy, lang);
  }

  @Get('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get all crm-peoples from workspace' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'filters', required: false, type: String, description: 'Filters with or and and conditions. Format: {"or": [{"field": "name", "value": "test"}], "and": [{"field": "status", "value": "active"}]}' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDir', required: false, type: String, description: 'Sort direction (asc or desc)', enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'CrmPeople retrieved successfully', type: ICrmPeoplePaginatedHttpResponse })
  async findAll(
    @Req() req: any,
    @Query() query: CrmPeopleFilterDto,
    @I18nLang() lang?: string
  ): Promise<ICrmPeoplePaginatedHttpResponse | ICrmPeoplesHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const sort = query.sortBy && query.sortDir ? { field: query.sortBy, direction: query.sortDir } : undefined;
    return this.crmPeopleService.findAll(workspaceId, lang, query.page, query.limit, query.filters, sort);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get crm-people by ID' })
  @ApiResponse({ status: 200, description: 'CrmPeople retrieved successfully', type: ICrmPeopleHttpResponse })
  async findById(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<ICrmPeopleHttpResponse> {
    const workspaceId = req.user.workspaceId;
    return this.crmPeopleService.findById(id, workspaceId, lang);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Update crm-people by ID' })
  @ApiResponse({ status: 200, description: 'CrmPeople updated successfully', type: ICrmPeopleHttpResponse })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be crm-people creator or workspace owner' })
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: UpdateCrmPeopleDto,
    @I18nLang() lang?: string
  ): Promise<ICrmPeopleHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.crmPeopleService.update(id, body, workspaceId, userId, lang);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Delete crm-people by ID' })
  @ApiResponse({ status: 204, description: 'CrmPeople deleted successfully' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be crm-people creator or workspace owner' })
  async delete(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.crmPeopleService.delete(id, workspaceId, userId, lang);
  }

}