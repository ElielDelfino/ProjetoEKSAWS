import { Body, Controller, Delete, Get, HttpCode, Post, Put, Req, UseGuards, Param, Query, UploadedFile, UseInterceptors, UploadedFiles } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiSecurity, ApiTags, ApiQuery, ApiConsumes, ApiBody, ApiParam } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { JobsService } from "./jobs.service";
import { AuthGuard } from "@nestjs/passport";
import { I18nLang } from "nestjs-i18n";
import { CreateJobsDto, UpdateJobsDto, JobsFilterDto } from "./dto";
import { IJobsHttpResponse, IJobssHttpResponse, IJobsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { getUploadService } from "src/utils/upload.utils";
import { STORAGE } from "src/common/constants/storage.constant";
import { ConfigService } from "@nestjs/config";
import { UploadServiceInterface } from "src/common/services/upload/upload-service.interface";

@ApiTags('Jobs')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('/jobs')
export class JobsController {
  private readonly uploadService: UploadServiceInterface;

  constructor(
    private readonly jobsService: JobsService,
    private readonly configService: ConfigService,
  ) {
    const UploadServiceClass = getUploadService(STORAGE);
    this.uploadService = new UploadServiceClass(this.configService);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Create a new jobs' })
  @ApiResponse({ status: 201, description: 'Jobs created successfully', type: IJobsHttpResponse })
  async create(
    @Req() req: any,
    @Body() body: CreateJobsDto,
    @I18nLang() lang?: string
  ): Promise<IJobsHttpResponse> {
    const workspaceId = body.workspaceId || req.user.workspaceId;
    const createdBy = body.createdBy || req.user.userId;
    
    return this.jobsService.create(body, workspaceId, createdBy, lang);
  }

  @Get('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get all jobss from workspace' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'filters', required: false, type: String, description: 'Filters with or and and conditions. Format: {"or": [{"field": "name", "value": "test"}], "and": [{"field": "status", "value": "active"}]}' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDir', required: false, type: String, description: 'Sort direction (asc or desc)', enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'Jobs retrieved successfully', type: IJobsPaginatedHttpResponse })
  async findAll(
    @Req() req: any,
    @Query() query: JobsFilterDto,
    @I18nLang() lang?: string
  ): Promise<IJobsPaginatedHttpResponse | IJobssHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const sort = query.sortBy && query.sortDir ? { field: query.sortBy, direction: query.sortDir } : undefined;
    return this.jobsService.findAll(workspaceId, lang, query.page, query.limit, query.filters, sort);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get jobs by ID' })
  @ApiResponse({ status: 200, description: 'Jobs retrieved successfully', type: IJobsHttpResponse })
  async findById(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IJobsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    return this.jobsService.findById(id, workspaceId, lang);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Update jobs by ID' })
  @ApiResponse({ status: 200, description: 'Jobs updated successfully', type: IJobsHttpResponse })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be jobs creator or workspace owner' })
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: UpdateJobsDto,
    @I18nLang() lang?: string
  ): Promise<IJobsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.jobsService.update(id, body, workspaceId, userId, lang);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Delete jobs by ID' })
  @ApiResponse({ status: 204, description: 'Jobs deleted successfully' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be jobs creator or workspace owner' })
  async delete(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.jobsService.delete(id, workspaceId, userId, lang);
  }

}