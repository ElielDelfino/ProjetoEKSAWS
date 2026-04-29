import { Body, Controller, Delete, Get, HttpCode, Post, Put, Req, UseGuards, Param, Query, UploadedFile, UseInterceptors, UploadedFiles } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiSecurity, ApiTags, ApiQuery, ApiConsumes, ApiBody, ApiParam } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { ProjectListsService } from "./project-lists.service";
import { AuthGuard } from "@nestjs/passport";
import { I18nLang } from "nestjs-i18n";
import { CreateProjectListsDto, UpdateProjectListsDto, ProjectListsFilterDto } from "./dto";
import { IProjectListsHttpResponse, IProjectListssHttpResponse, IProjectListsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { getUploadService } from "src/utils/upload.utils";
import { STORAGE } from "src/common/constants/storage.constant";
import { ConfigService } from "@nestjs/config";
import { UploadServiceInterface } from "src/common/services/upload/upload-service.interface";

@ApiTags('ProjectLists')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('/project-lists')
export class ProjectListsController {
  private readonly uploadService: UploadServiceInterface;

  constructor(
    private readonly projectListsService: ProjectListsService,
    private readonly configService: ConfigService,
  ) {
    const UploadServiceClass = getUploadService(STORAGE);
    this.uploadService = new UploadServiceClass(this.configService);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Create a new project-lists' })
  @ApiResponse({ status: 201, description: 'ProjectLists created successfully', type: IProjectListsHttpResponse })
  async create(
    @Req() req: any,
    @Body() body: CreateProjectListsDto,
    @I18nLang() lang?: string
  ): Promise<IProjectListsHttpResponse> {
    const workspaceId = body.workspaceId || req.user.workspaceId;
    const createdBy = body.createdBy || req.user.userId;
    
    return this.projectListsService.create(body, workspaceId, createdBy, lang);
  }

  @Get('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get all project-listss from workspace' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'filters', required: false, type: String, description: 'Filters with or and and conditions. Format: {"or": [{"field": "name", "value": "test"}], "and": [{"field": "status", "value": "active"}]}' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDir', required: false, type: String, description: 'Sort direction (asc or desc)', enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'ProjectLists retrieved successfully', type: IProjectListsPaginatedHttpResponse })
  async findAll(
    @Req() req: any,
    @Query() query: ProjectListsFilterDto,
    @I18nLang() lang?: string
  ): Promise<IProjectListsPaginatedHttpResponse | IProjectListssHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const sort = query.sortBy && query.sortDir ? { field: query.sortBy, direction: query.sortDir } : undefined;
    return this.projectListsService.findAll(workspaceId, lang, query.page, query.limit, query.filters, sort);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get project-lists by ID' })
  @ApiResponse({ status: 200, description: 'ProjectLists retrieved successfully', type: IProjectListsHttpResponse })
  async findById(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IProjectListsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    return this.projectListsService.findById(id, workspaceId, lang);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Update project-lists by ID' })
  @ApiResponse({ status: 200, description: 'ProjectLists updated successfully', type: IProjectListsHttpResponse })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be project-lists creator or workspace owner' })
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: UpdateProjectListsDto,
    @I18nLang() lang?: string
  ): Promise<IProjectListsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.projectListsService.update(id, body, workspaceId, userId, lang);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Delete project-lists by ID' })
  @ApiResponse({ status: 204, description: 'ProjectLists deleted successfully' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be project-lists creator or workspace owner' })
  async delete(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.projectListsService.delete(id, workspaceId, userId, lang);
  }

}