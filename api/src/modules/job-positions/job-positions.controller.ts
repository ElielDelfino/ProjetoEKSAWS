import { Body, Controller, Delete, Get, HttpCode, Post, Put, Req, UseGuards, Param, Query, UploadedFile, UseInterceptors, UploadedFiles } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiSecurity, ApiTags, ApiQuery, ApiConsumes, ApiBody, ApiParam } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { JobPositionsService } from "./job-positions.service";
import { AuthGuard } from "@nestjs/passport";
import { I18nLang } from "nestjs-i18n";
import { CreateJobPositionsDto, UpdateJobPositionsDto, JobPositionsFilterDto } from "./dto";
import { IJobPositionsHttpResponse, IJobPositionssHttpResponse, IJobPositionsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { getUploadService } from "src/utils/upload.utils";
import { STORAGE } from "src/common/constants/storage.constant";
import { ConfigService } from "@nestjs/config";
import { UploadServiceInterface } from "src/common/services/upload/upload-service.interface";

@ApiTags('JobPositions')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('/job-positions')
export class JobPositionsController {
  private readonly uploadService: UploadServiceInterface;

  constructor(
    private readonly jobPositionsService: JobPositionsService,
    private readonly configService: ConfigService,
  ) {
    const UploadServiceClass = getUploadService(STORAGE);
    this.uploadService = new UploadServiceClass(this.configService);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Create a new job-positions' })
  @ApiResponse({ status: 201, description: 'JobPositions created successfully', type: IJobPositionsHttpResponse })
  async create(
    @Req() req: any,
    @Body() body: CreateJobPositionsDto,
    @I18nLang() lang?: string
  ): Promise<IJobPositionsHttpResponse> {
    const workspaceId = body.workspaceId || req.user.workspaceId;
    const createdBy = body.createdBy || req.user.userId;
    
    return this.jobPositionsService.create(body, workspaceId, createdBy, lang);
  }

  @Get('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get all job-positionss from workspace' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'filters', required: false, type: String, description: 'Filters with or and and conditions. Format: {"or": [{"field": "name", "value": "test"}], "and": [{"field": "status", "value": "active"}]}' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDir', required: false, type: String, description: 'Sort direction (asc or desc)', enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'JobPositions retrieved successfully', type: IJobPositionsPaginatedHttpResponse })
  async findAll(
    @Req() req: any,
    @Query() query: JobPositionsFilterDto,
    @I18nLang() lang?: string
  ): Promise<IJobPositionsPaginatedHttpResponse | IJobPositionssHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const sort = query.sortBy && query.sortDir ? { field: query.sortBy, direction: query.sortDir } : undefined;
    return this.jobPositionsService.findAll(workspaceId, lang, query.page, query.limit, query.filters, sort);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get job-positions by ID' })
  @ApiResponse({ status: 200, description: 'JobPositions retrieved successfully', type: IJobPositionsHttpResponse })
  async findById(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IJobPositionsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    return this.jobPositionsService.findById(id, workspaceId, lang);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Update job-positions by ID' })
  @ApiResponse({ status: 200, description: 'JobPositions updated successfully', type: IJobPositionsHttpResponse })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be job-positions creator or workspace owner' })
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: UpdateJobPositionsDto,
    @I18nLang() lang?: string
  ): Promise<IJobPositionsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.jobPositionsService.update(id, body, workspaceId, userId, lang);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Delete job-positions by ID' })
  @ApiResponse({ status: 204, description: 'JobPositions deleted successfully' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be job-positions creator or workspace owner' })
  async delete(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.jobPositionsService.delete(id, workspaceId, userId, lang);
  }

}