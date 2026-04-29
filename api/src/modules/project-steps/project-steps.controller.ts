import { Body, Controller, Delete, Get, HttpCode, Post, Put, Req, UseGuards, Param, Query, UploadedFile, UseInterceptors, UploadedFiles } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiSecurity, ApiTags, ApiQuery, ApiConsumes, ApiBody, ApiParam } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { ProjectStepsService } from "./project-steps.service";
import { AuthGuard } from "@nestjs/passport";
import { I18nLang } from "nestjs-i18n";
import { CreateProjectStepsDto, UpdateProjectStepsDto, ProjectStepsFilterDto } from "./dto";
import { IProjectStepsHttpResponse, IProjectStepssHttpResponse, IProjectStepsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { getUploadService } from "src/utils/upload.utils";
import { STORAGE } from "src/common/constants/storage.constant";
import { ConfigService } from "@nestjs/config";
import { UploadServiceInterface } from "src/common/services/upload/upload-service.interface";

@ApiTags('ProjectSteps')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('/project-steps')
export class ProjectStepsController {
  private readonly uploadService: UploadServiceInterface;

  constructor(
    private readonly projectStepsService: ProjectStepsService,
    private readonly configService: ConfigService,
  ) {
    const UploadServiceClass = getUploadService(STORAGE);
    this.uploadService = new UploadServiceClass(this.configService);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Create a new project-steps' })
  @ApiResponse({ status: 201, description: 'ProjectSteps created successfully', type: IProjectStepsHttpResponse })
  async create(
    @Req() req: any,
    @Body() body: CreateProjectStepsDto,
    @I18nLang() lang?: string
  ): Promise<IProjectStepsHttpResponse> {
    const workspaceId = body.workspaceId || req.user.workspaceId;
    const createdBy = body.createdBy || req.user.userId;
    
    return this.projectStepsService.create(body, workspaceId, createdBy, lang);
  }

  @Get('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get all project-stepss from workspace' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'filters', required: false, type: String, description: 'Filters with or and and conditions. Format: {"or": [{"field": "name", "value": "test"}], "and": [{"field": "status", "value": "active"}]}' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDir', required: false, type: String, description: 'Sort direction (asc or desc)', enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'ProjectSteps retrieved successfully', type: IProjectStepsPaginatedHttpResponse })
  async findAll(
    @Req() req: any,
    @Query() query: ProjectStepsFilterDto,
    @I18nLang() lang?: string
  ): Promise<IProjectStepsPaginatedHttpResponse | IProjectStepssHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const sort = query.sortBy && query.sortDir ? { field: query.sortBy, direction: query.sortDir } : undefined;
    return this.projectStepsService.findAll(workspaceId, lang, query.page, query.limit, query.filters, sort);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get project-steps by ID' })
  @ApiResponse({ status: 200, description: 'ProjectSteps retrieved successfully', type: IProjectStepsHttpResponse })
  async findById(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IProjectStepsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    return this.projectStepsService.findById(id, workspaceId, lang);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Update project-steps by ID' })
  @ApiResponse({ status: 200, description: 'ProjectSteps updated successfully', type: IProjectStepsHttpResponse })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be project-steps creator or workspace owner' })
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: UpdateProjectStepsDto,
    @I18nLang() lang?: string
  ): Promise<IProjectStepsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.projectStepsService.update(id, body, workspaceId, userId, lang);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Delete project-steps by ID' })
  @ApiResponse({ status: 204, description: 'ProjectSteps deleted successfully' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be project-steps creator or workspace owner' })
  async delete(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.projectStepsService.delete(id, workspaceId, userId, lang);
  }

}