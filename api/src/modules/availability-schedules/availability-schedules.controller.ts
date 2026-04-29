import { Body, Controller, Delete, Get, HttpCode, Post, Put, Req, UseGuards, Param, Query, UploadedFile, UseInterceptors, UploadedFiles } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiSecurity, ApiTags, ApiQuery, ApiConsumes, ApiBody, ApiParam } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { AvailabilitySchedulesService } from "./availability-schedules.service";
import { AuthGuard } from "@nestjs/passport";
import { I18nLang } from "nestjs-i18n";
import { CreateAvailabilitySchedulesDto, UpdateAvailabilitySchedulesDto, AvailabilitySchedulesFilterDto } from "./dto";
import { IAvailabilitySchedulesHttpResponse, IAvailabilitySchedulessHttpResponse, IAvailabilitySchedulesPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { getUploadService } from "src/utils/upload.utils";
import { STORAGE } from "src/common/constants/storage.constant";
import { ConfigService } from "@nestjs/config";
import { UploadServiceInterface } from "src/common/services/upload/upload-service.interface";

@ApiTags('AvailabilitySchedules')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('/availability-schedules')
export class AvailabilitySchedulesController {
  private readonly uploadService: UploadServiceInterface;

  constructor(
    private readonly availabilitySchedulesService: AvailabilitySchedulesService,
    private readonly configService: ConfigService,
  ) {
    const UploadServiceClass = getUploadService(STORAGE);
    this.uploadService = new UploadServiceClass(this.configService);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Create a new availability-schedules' })
  @ApiResponse({ status: 201, description: 'AvailabilitySchedules created successfully', type: IAvailabilitySchedulesHttpResponse })
  async create(
    @Req() req: any,
    @Body() body: CreateAvailabilitySchedulesDto,
    @I18nLang() lang?: string
  ): Promise<IAvailabilitySchedulesHttpResponse> {
    const workspaceId = body.workspaceId || req.user.workspaceId;
    const createdBy = body.createdBy || req.user.userId;
    
    return this.availabilitySchedulesService.create(body, workspaceId, createdBy, lang);
  }

  @Get('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get all availability-scheduless from workspace' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'filters', required: false, type: String, description: 'Filters with or and and conditions. Format: {"or": [{"field": "name", "value": "test"}], "and": [{"field": "status", "value": "active"}]}' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDir', required: false, type: String, description: 'Sort direction (asc or desc)', enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'AvailabilitySchedules retrieved successfully', type: IAvailabilitySchedulesPaginatedHttpResponse })
  async findAll(
    @Req() req: any,
    @Query() query: AvailabilitySchedulesFilterDto,
    @I18nLang() lang?: string
  ): Promise<IAvailabilitySchedulesPaginatedHttpResponse | IAvailabilitySchedulessHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const sort = query.sortBy && query.sortDir ? { field: query.sortBy, direction: query.sortDir } : undefined;
    return this.availabilitySchedulesService.findAll(workspaceId, lang, query.page, query.limit, query.filters, sort);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get availability-schedules by ID' })
  @ApiResponse({ status: 200, description: 'AvailabilitySchedules retrieved successfully', type: IAvailabilitySchedulesHttpResponse })
  async findById(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IAvailabilitySchedulesHttpResponse> {
    const workspaceId = req.user.workspaceId;
    return this.availabilitySchedulesService.findById(id, workspaceId, lang);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Update availability-schedules by ID' })
  @ApiResponse({ status: 200, description: 'AvailabilitySchedules updated successfully', type: IAvailabilitySchedulesHttpResponse })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be availability-schedules creator or workspace owner' })
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: UpdateAvailabilitySchedulesDto,
    @I18nLang() lang?: string
  ): Promise<IAvailabilitySchedulesHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.availabilitySchedulesService.update(id, body, workspaceId, userId, lang);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Delete availability-schedules by ID' })
  @ApiResponse({ status: 204, description: 'AvailabilitySchedules deleted successfully' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be availability-schedules creator or workspace owner' })
  async delete(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.availabilitySchedulesService.delete(id, workspaceId, userId, lang);
  }

}