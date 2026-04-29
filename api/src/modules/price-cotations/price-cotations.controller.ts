import { Body, Controller, Delete, Get, HttpCode, Post, Put, Req, UseGuards, Param, Query, UploadedFile, UseInterceptors, UploadedFiles } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiSecurity, ApiTags, ApiQuery, ApiConsumes, ApiBody, ApiParam } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { PriceCotationsService } from "./price-cotations.service";
import { AuthGuard } from "@nestjs/passport";
import { I18nLang } from "nestjs-i18n";
import { CreatePriceCotationsDto, UpdatePriceCotationsDto, PriceCotationsFilterDto } from "./dto";
import { IPriceCotationsHttpResponse, IPriceCotationssHttpResponse, IPriceCotationsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { getUploadService } from "src/utils/upload.utils";
import { STORAGE } from "src/common/constants/storage.constant";
import { ConfigService } from "@nestjs/config";
import { UploadServiceInterface } from "src/common/services/upload/upload-service.interface";

@ApiTags('PriceCotations')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('/price-cotations')
export class PriceCotationsController {
  private readonly uploadService: UploadServiceInterface;

  constructor(
    private readonly priceCotationsService: PriceCotationsService,
    private readonly configService: ConfigService,
  ) {
    const UploadServiceClass = getUploadService(STORAGE);
    this.uploadService = new UploadServiceClass(this.configService);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Create a new price-cotations' })
  @ApiResponse({ status: 201, description: 'PriceCotations created successfully', type: IPriceCotationsHttpResponse })
  async create(
    @Req() req: any,
    @Body() body: CreatePriceCotationsDto,
    @I18nLang() lang?: string
  ): Promise<IPriceCotationsHttpResponse> {
    const workspaceId = body.workspaceId || req.user.workspaceId;
    const createdBy = body.createdBy || req.user.userId;
    
    return this.priceCotationsService.create(body, workspaceId, createdBy, lang);
  }

  @Get('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get all price-cotationss from workspace' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'filters', required: false, type: String, description: 'Filters with or and and conditions. Format: {"or": [{"field": "name", "value": "test"}], "and": [{"field": "status", "value": "active"}]}' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDir', required: false, type: String, description: 'Sort direction (asc or desc)', enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'PriceCotations retrieved successfully', type: IPriceCotationsPaginatedHttpResponse })
  async findAll(
    @Req() req: any,
    @Query() query: PriceCotationsFilterDto,
    @I18nLang() lang?: string
  ): Promise<IPriceCotationsPaginatedHttpResponse | IPriceCotationssHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const sort = query.sortBy && query.sortDir ? { field: query.sortBy, direction: query.sortDir } : undefined;
    return this.priceCotationsService.findAll(workspaceId, lang, query.page, query.limit, query.filters, sort);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get price-cotations by ID' })
  @ApiResponse({ status: 200, description: 'PriceCotations retrieved successfully', type: IPriceCotationsHttpResponse })
  async findById(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IPriceCotationsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    return this.priceCotationsService.findById(id, workspaceId, lang);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Update price-cotations by ID' })
  @ApiResponse({ status: 200, description: 'PriceCotations updated successfully', type: IPriceCotationsHttpResponse })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be price-cotations creator or workspace owner' })
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: UpdatePriceCotationsDto,
    @I18nLang() lang?: string
  ): Promise<IPriceCotationsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.priceCotationsService.update(id, body, workspaceId, userId, lang);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Delete price-cotations by ID' })
  @ApiResponse({ status: 204, description: 'PriceCotations deleted successfully' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be price-cotations creator or workspace owner' })
  async delete(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.priceCotationsService.delete(id, workspaceId, userId, lang);
  }

}