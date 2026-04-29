import { Body, Controller, Delete, Get, HttpCode, Post, Put, Req, UseGuards, Param, Query, UploadedFile, UseInterceptors, UploadedFiles } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiSecurity, ApiTags, ApiQuery, ApiConsumes, ApiBody, ApiParam } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { ProjectModulesService } from "./project-modules.service";
import { AuthGuard } from "@nestjs/passport";
import { I18nLang } from "nestjs-i18n";
import { CreateProjectModulesDto, UpdateProjectModulesDto, ProjectModulesFilterDto } from "./dto";
import { IProjectModulesHttpResponse, IProjectModulessHttpResponse, IProjectModulesPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { getUploadService } from "src/utils/upload.utils";
import { STORAGE } from "src/common/constants/storage.constant";
import { ConfigService } from "@nestjs/config";
import { UploadServiceInterface } from "src/common/services/upload/upload-service.interface";

@ApiTags('ProjectModules')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('/project-modules')
export class ProjectModulesController {
  private readonly uploadService: UploadServiceInterface;

  constructor(
    private readonly projectModulesService: ProjectModulesService,
    private readonly configService: ConfigService,
  ) {
    const UploadServiceClass = getUploadService(STORAGE);
    this.uploadService = new UploadServiceClass(this.configService);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Create a new project-modules' })
  @ApiResponse({ status: 201, description: 'ProjectModules created successfully', type: IProjectModulesHttpResponse })
  async create(
    @Req() req: any,
    @Body() body: CreateProjectModulesDto,
    @I18nLang() lang?: string
  ): Promise<IProjectModulesHttpResponse> {
    const workspaceId = body.workspaceId || req.user.workspaceId;
    const createdBy = body.createdBy || req.user.userId;
    
    return this.projectModulesService.create(body, workspaceId, createdBy, lang);
  }

  @Get('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get all project-moduless from workspace' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'filters', required: false, type: String, description: 'Filters with or and and conditions. Format: {"or": [{"field": "name", "value": "test"}], "and": [{"field": "status", "value": "active"}]}' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDir', required: false, type: String, description: 'Sort direction (asc or desc)', enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'ProjectModules retrieved successfully', type: IProjectModulesPaginatedHttpResponse })
  async findAll(
    @Req() req: any,
    @Query() query: ProjectModulesFilterDto,
    @I18nLang() lang?: string
  ): Promise<IProjectModulesPaginatedHttpResponse | IProjectModulessHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const sort = query.sortBy && query.sortDir ? { field: query.sortBy, direction: query.sortDir } : undefined;
    return this.projectModulesService.findAll(workspaceId, lang, query.page, query.limit, query.filters, sort);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get project-modules by ID' })
  @ApiResponse({ status: 200, description: 'ProjectModules retrieved successfully', type: IProjectModulesHttpResponse })
  async findById(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IProjectModulesHttpResponse> {
    const workspaceId = req.user.workspaceId;
    return this.projectModulesService.findById(id, workspaceId, lang);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Update project-modules by ID' })
  @ApiResponse({ status: 200, description: 'ProjectModules updated successfully', type: IProjectModulesHttpResponse })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be project-modules creator or workspace owner' })
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: UpdateProjectModulesDto,
    @I18nLang() lang?: string
  ): Promise<IProjectModulesHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.projectModulesService.update(id, body, workspaceId, userId, lang);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Delete project-modules by ID' })
  @ApiResponse({ status: 204, description: 'ProjectModules deleted successfully' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be project-modules creator or workspace owner' })
  async delete(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.projectModulesService.delete(id, workspaceId, userId, lang);
  }

}