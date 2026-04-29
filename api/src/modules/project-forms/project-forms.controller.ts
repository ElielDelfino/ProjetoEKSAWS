import { Body, Controller, Delete, Get, HttpCode, Post, Put, Req, UseGuards, Param, Query, UploadedFile, UseInterceptors, UploadedFiles } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiSecurity, ApiTags, ApiQuery, ApiConsumes, ApiBody, ApiParam } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { ProjectFormsService } from "./project-forms.service";
import { AuthGuard } from "@nestjs/passport";
import { I18nLang } from "nestjs-i18n";
import { CreateProjectFormsDto, UpdateProjectFormsDto, ProjectFormsFilterDto } from "./dto";
import { IProjectFormsHttpResponse, IProjectFormssHttpResponse, IProjectFormsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { getUploadService } from "src/utils/upload.utils";
import { STORAGE } from "src/common/constants/storage.constant";
import { ConfigService } from "@nestjs/config";
import { UploadServiceInterface } from "src/common/services/upload/upload-service.interface";

@ApiTags('ProjectForms')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('/project-forms')
export class ProjectFormsController {
  private readonly uploadService: UploadServiceInterface;

  constructor(
    private readonly projectFormsService: ProjectFormsService,
    private readonly configService: ConfigService,
  ) {
    const UploadServiceClass = getUploadService(STORAGE);
    this.uploadService = new UploadServiceClass(this.configService);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Create a new project-forms' })
  @ApiResponse({ status: 201, description: 'ProjectForms created successfully', type: IProjectFormsHttpResponse })
  async create(
    @Req() req: any,
    @Body() body: CreateProjectFormsDto,
    @I18nLang() lang?: string
  ): Promise<IProjectFormsHttpResponse> {
    const workspaceId = body.workspaceId || req.user.workspaceId;
    const createdBy = body.createdBy || req.user.userId;
    
    return this.projectFormsService.create(body, workspaceId, createdBy, lang);
  }

  @Get('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get all project-formss from workspace' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'filters', required: false, type: String, description: 'Filters with or and and conditions. Format: {"or": [{"field": "name", "value": "test"}], "and": [{"field": "status", "value": "active"}]}' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDir', required: false, type: String, description: 'Sort direction (asc or desc)', enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'ProjectForms retrieved successfully', type: IProjectFormsPaginatedHttpResponse })
  async findAll(
    @Req() req: any,
    @Query() query: ProjectFormsFilterDto,
    @I18nLang() lang?: string
  ): Promise<IProjectFormsPaginatedHttpResponse | IProjectFormssHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const sort = query.sortBy && query.sortDir ? { field: query.sortBy, direction: query.sortDir } : undefined;
    return this.projectFormsService.findAll(workspaceId, lang, query.page, query.limit, query.filters, sort);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get project-forms by ID' })
  @ApiResponse({ status: 200, description: 'ProjectForms retrieved successfully', type: IProjectFormsHttpResponse })
  async findById(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IProjectFormsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    return this.projectFormsService.findById(id, workspaceId, lang);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Update project-forms by ID' })
  @ApiResponse({ status: 200, description: 'ProjectForms updated successfully', type: IProjectFormsHttpResponse })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be project-forms creator or workspace owner' })
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: UpdateProjectFormsDto,
    @I18nLang() lang?: string
  ): Promise<IProjectFormsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.projectFormsService.update(id, body, workspaceId, userId, lang);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Delete project-forms by ID' })
  @ApiResponse({ status: 204, description: 'ProjectForms deleted successfully' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be project-forms creator or workspace owner' })
  async delete(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.projectFormsService.delete(id, workspaceId, userId, lang);
  }

}