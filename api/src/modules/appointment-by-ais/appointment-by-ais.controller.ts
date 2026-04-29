import { Body, Controller, Delete, Get, HttpCode, Post, Put, Req, UseGuards, Param, Query, UploadedFile, UseInterceptors, UploadedFiles } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiSecurity, ApiTags, ApiQuery, ApiConsumes, ApiBody, ApiParam } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { AppointmentByAisService } from "./appointment-by-ais.service";
import { AuthGuard } from "@nestjs/passport";
import { I18nLang } from "nestjs-i18n";
import { CreateAppointmentByAisDto, UpdateAppointmentByAisDto, AppointmentByAisFilterDto } from "./dto";
import { IAppointmentByAisHttpResponse, IAppointmentByAissHttpResponse, IAppointmentByAisPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { getUploadService } from "src/utils/upload.utils";
import { STORAGE } from "src/common/constants/storage.constant";
import { ConfigService } from "@nestjs/config";
import { UploadServiceInterface } from "src/common/services/upload/upload-service.interface";

@ApiTags('AppointmentByAis')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('/appointment-by-ais')
export class AppointmentByAisController {
  private readonly uploadService: UploadServiceInterface;

  constructor(
    private readonly appointmentByAisService: AppointmentByAisService,
    private readonly configService: ConfigService,
  ) {
    const UploadServiceClass = getUploadService(STORAGE);
    this.uploadService = new UploadServiceClass(this.configService);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Create a new appointment-by-ais' })
  @ApiResponse({ status: 201, description: 'AppointmentByAis created successfully', type: IAppointmentByAisHttpResponse })
  async create(
    @Req() req: any,
    @Body() body: CreateAppointmentByAisDto,
    @I18nLang() lang?: string
  ): Promise<IAppointmentByAisHttpResponse> {
    const workspaceId = body.workspaceId || req.user.workspaceId;
    const createdBy = body.createdBy || req.user.userId;
    
    return this.appointmentByAisService.create(body, workspaceId, createdBy, lang);
  }

  @Get('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get all appointment-by-aiss from workspace' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'filters', required: false, type: String, description: 'Filters with or and and conditions. Format: {"or": [{"field": "name", "value": "test"}], "and": [{"field": "status", "value": "active"}]}' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDir', required: false, type: String, description: 'Sort direction (asc or desc)', enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'AppointmentByAis retrieved successfully', type: IAppointmentByAisPaginatedHttpResponse })
  async findAll(
    @Req() req: any,
    @Query() query: AppointmentByAisFilterDto,
    @I18nLang() lang?: string
  ): Promise<IAppointmentByAisPaginatedHttpResponse | IAppointmentByAissHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const sort = query.sortBy && query.sortDir ? { field: query.sortBy, direction: query.sortDir } : undefined;
    return this.appointmentByAisService.findAll(workspaceId, lang, query.page, query.limit, query.filters, sort);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get appointment-by-ais by ID' })
  @ApiResponse({ status: 200, description: 'AppointmentByAis retrieved successfully', type: IAppointmentByAisHttpResponse })
  async findById(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IAppointmentByAisHttpResponse> {
    const workspaceId = req.user.workspaceId;
    return this.appointmentByAisService.findById(id, workspaceId, lang);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Update appointment-by-ais by ID' })
  @ApiResponse({ status: 200, description: 'AppointmentByAis updated successfully', type: IAppointmentByAisHttpResponse })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be appointment-by-ais creator or workspace owner' })
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: UpdateAppointmentByAisDto,
    @I18nLang() lang?: string
  ): Promise<IAppointmentByAisHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.appointmentByAisService.update(id, body, workspaceId, userId, lang);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Delete appointment-by-ais by ID' })
  @ApiResponse({ status: 204, description: 'AppointmentByAis deleted successfully' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be appointment-by-ais creator or workspace owner' })
  async delete(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.appointmentByAisService.delete(id, workspaceId, userId, lang);
  }

}