import { Body, Controller, Delete, Get, HttpCode, Post, Put, Req, UseGuards, Param, Query, UploadedFile, UseInterceptors, UploadedFiles } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiSecurity, ApiTags, ApiQuery, ApiConsumes, ApiBody, ApiParam } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { AppointmentsService } from "./appointments.service";
import { AuthGuard } from "@nestjs/passport";
import { I18nLang } from "nestjs-i18n";
import { CreateAppointmentsDto, UpdateAppointmentsDto, AppointmentsFilterDto } from "./dto";
import { IAppointmentsHttpResponse, IAppointmentssHttpResponse, IAppointmentsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { getUploadService } from "src/utils/upload.utils";
import { STORAGE } from "src/common/constants/storage.constant";
import { ConfigService } from "@nestjs/config";
import { UploadServiceInterface } from "src/common/services/upload/upload-service.interface";

@ApiTags('Appointments')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('/appointments')
export class AppointmentsController {
  private readonly uploadService: UploadServiceInterface;

  constructor(
    private readonly appointmentsService: AppointmentsService,
    private readonly configService: ConfigService,
  ) {
    const UploadServiceClass = getUploadService(STORAGE);
    this.uploadService = new UploadServiceClass(this.configService);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Create a new appointments' })
  @ApiResponse({ status: 201, description: 'Appointments created successfully', type: IAppointmentsHttpResponse })
  async create(
    @Req() req: any,
    @Body() body: CreateAppointmentsDto,
    @I18nLang() lang?: string
  ): Promise<IAppointmentsHttpResponse> {
    const workspaceId = body.workspaceId || req.user.workspaceId;
    const createdBy = body.createdBy || req.user.userId;
    
    return this.appointmentsService.create(body, workspaceId, createdBy, lang);
  }

  @Get('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get all appointmentss from workspace' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'filters', required: false, type: String, description: 'Filters with or and and conditions. Format: {"or": [{"field": "name", "value": "test"}], "and": [{"field": "status", "value": "active"}]}' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDir', required: false, type: String, description: 'Sort direction (asc or desc)', enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'Appointments retrieved successfully', type: IAppointmentsPaginatedHttpResponse })
  async findAll(
    @Req() req: any,
    @Query() query: AppointmentsFilterDto,
    @I18nLang() lang?: string
  ): Promise<IAppointmentsPaginatedHttpResponse | IAppointmentssHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const sort = query.sortBy && query.sortDir ? { field: query.sortBy, direction: query.sortDir } : undefined;
    return this.appointmentsService.findAll(workspaceId, lang, query.page, query.limit, query.filters, sort);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get appointments by ID' })
  @ApiResponse({ status: 200, description: 'Appointments retrieved successfully', type: IAppointmentsHttpResponse })
  async findById(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IAppointmentsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    return this.appointmentsService.findById(id, workspaceId, lang);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Update appointments by ID' })
  @ApiResponse({ status: 200, description: 'Appointments updated successfully', type: IAppointmentsHttpResponse })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be appointments creator or workspace owner' })
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: UpdateAppointmentsDto,
    @I18nLang() lang?: string
  ): Promise<IAppointmentsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.appointmentsService.update(id, body, workspaceId, userId, lang);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Delete appointments by ID' })
  @ApiResponse({ status: 204, description: 'Appointments deleted successfully' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be appointments creator or workspace owner' })
  async delete(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.appointmentsService.delete(id, workspaceId, userId, lang);
  }

}