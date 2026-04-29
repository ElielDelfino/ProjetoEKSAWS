import { Body, Controller, Delete, Get, HttpCode, Post, Put, Req, UseGuards, Param, Query, UploadedFile, UseInterceptors, UploadedFiles } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiSecurity, ApiTags, ApiQuery, ApiConsumes, ApiBody, ApiParam } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { WarehouseLocationsService } from "./warehouse-locations.service";
import { AuthGuard } from "@nestjs/passport";
import { I18nLang } from "nestjs-i18n";
import { CreateWarehouseLocationsDto, UpdateWarehouseLocationsDto, WarehouseLocationsFilterDto } from "./dto";
import { IWarehouseLocationsHttpResponse, IWarehouseLocationssHttpResponse, IWarehouseLocationsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { getUploadService } from "src/utils/upload.utils";
import { STORAGE } from "src/common/constants/storage.constant";
import { ConfigService } from "@nestjs/config";
import { UploadServiceInterface } from "src/common/services/upload/upload-service.interface";

@ApiTags('WarehouseLocations')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('/warehouse-locations')
export class WarehouseLocationsController {
  private readonly uploadService: UploadServiceInterface;

  constructor(
    private readonly warehouseLocationsService: WarehouseLocationsService,
    private readonly configService: ConfigService,
  ) {
    const UploadServiceClass = getUploadService(STORAGE);
    this.uploadService = new UploadServiceClass(this.configService);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Create a new warehouse-locations' })
  @ApiResponse({ status: 201, description: 'WarehouseLocations created successfully', type: IWarehouseLocationsHttpResponse })
  async create(
    @Req() req: any,
    @Body() body: CreateWarehouseLocationsDto,
    @I18nLang() lang?: string
  ): Promise<IWarehouseLocationsHttpResponse> {
    const workspaceId = body.workspaceId || req.user.workspaceId;
    const createdBy = body.createdBy || req.user.userId;
    
    return this.warehouseLocationsService.create(body, workspaceId, createdBy, lang);
  }

  @Get('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get all warehouse-locationss from workspace' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'filters', required: false, type: String, description: 'Filters with or and and conditions. Format: {"or": [{"field": "name", "value": "test"}], "and": [{"field": "status", "value": "active"}]}' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDir', required: false, type: String, description: 'Sort direction (asc or desc)', enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'WarehouseLocations retrieved successfully', type: IWarehouseLocationsPaginatedHttpResponse })
  async findAll(
    @Req() req: any,
    @Query() query: WarehouseLocationsFilterDto,
    @I18nLang() lang?: string
  ): Promise<IWarehouseLocationsPaginatedHttpResponse | IWarehouseLocationssHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const sort = query.sortBy && query.sortDir ? { field: query.sortBy, direction: query.sortDir } : undefined;
    return this.warehouseLocationsService.findAll(workspaceId, lang, query.page, query.limit, query.filters, sort);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get warehouse-locations by ID' })
  @ApiResponse({ status: 200, description: 'WarehouseLocations retrieved successfully', type: IWarehouseLocationsHttpResponse })
  async findById(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IWarehouseLocationsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    return this.warehouseLocationsService.findById(id, workspaceId, lang);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Update warehouse-locations by ID' })
  @ApiResponse({ status: 200, description: 'WarehouseLocations updated successfully', type: IWarehouseLocationsHttpResponse })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be warehouse-locations creator or workspace owner' })
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: UpdateWarehouseLocationsDto,
    @I18nLang() lang?: string
  ): Promise<IWarehouseLocationsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.warehouseLocationsService.update(id, body, workspaceId, userId, lang);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Delete warehouse-locations by ID' })
  @ApiResponse({ status: 204, description: 'WarehouseLocations deleted successfully' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be warehouse-locations creator or workspace owner' })
  async delete(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.warehouseLocationsService.delete(id, workspaceId, userId, lang);
  }

}