import { Body, Controller, Delete, Get, HttpCode, Post, Put, Req, UseGuards, Param, Query, UploadedFile, UseInterceptors, UploadedFiles } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiSecurity, ApiTags, ApiQuery, ApiConsumes, ApiBody, ApiParam } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { GatewayCreditCardsService } from "./gateway-credit-cards.service";
import { AuthGuard } from "@nestjs/passport";
import { I18nLang } from "nestjs-i18n";
import { CreateGatewayCreditCardsDto, UpdateGatewayCreditCardsDto, GatewayCreditCardsFilterDto } from "./dto";
import { IGatewayCreditCardsHttpResponse, IGatewayCreditCardssHttpResponse, IGatewayCreditCardsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { getUploadService } from "src/utils/upload.utils";
import { STORAGE } from "src/common/constants/storage.constant";
import { ConfigService } from "@nestjs/config";
import { UploadServiceInterface } from "src/common/services/upload/upload-service.interface";

@ApiTags('GatewayCreditCards')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('/gateway-credit-cards')
export class GatewayCreditCardsController {
  private readonly uploadService: UploadServiceInterface;

  constructor(
    private readonly gatewayCreditCardsService: GatewayCreditCardsService,
    private readonly configService: ConfigService,
  ) {
    const UploadServiceClass = getUploadService(STORAGE);
    this.uploadService = new UploadServiceClass(this.configService);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Create a new gateway-credit-cards' })
  @ApiResponse({ status: 201, description: 'GatewayCreditCards created successfully', type: IGatewayCreditCardsHttpResponse })
  async create(
    @Req() req: any,
    @Body() body: CreateGatewayCreditCardsDto,
    @I18nLang() lang?: string
  ): Promise<IGatewayCreditCardsHttpResponse> {
    const workspaceId = body.workspaceId || req.user.workspaceId;
    const createdBy = body.createdBy || req.user.userId;
    
    return this.gatewayCreditCardsService.create(body, workspaceId, createdBy, lang);
  }

  @Get('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get all gateway-credit-cardss from workspace' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'filters', required: false, type: String, description: 'Filters with or and and conditions. Format: {"or": [{"field": "name", "value": "test"}], "and": [{"field": "status", "value": "active"}]}' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDir', required: false, type: String, description: 'Sort direction (asc or desc)', enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'GatewayCreditCards retrieved successfully', type: IGatewayCreditCardsPaginatedHttpResponse })
  async findAll(
    @Req() req: any,
    @Query() query: GatewayCreditCardsFilterDto,
    @I18nLang() lang?: string
  ): Promise<IGatewayCreditCardsPaginatedHttpResponse | IGatewayCreditCardssHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const sort = query.sortBy && query.sortDir ? { field: query.sortBy, direction: query.sortDir } : undefined;
    return this.gatewayCreditCardsService.findAll(workspaceId, lang, query.page, query.limit, query.filters, sort);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get gateway-credit-cards by ID' })
  @ApiResponse({ status: 200, description: 'GatewayCreditCards retrieved successfully', type: IGatewayCreditCardsHttpResponse })
  async findById(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IGatewayCreditCardsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    return this.gatewayCreditCardsService.findById(id, workspaceId, lang);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Update gateway-credit-cards by ID' })
  @ApiResponse({ status: 200, description: 'GatewayCreditCards updated successfully', type: IGatewayCreditCardsHttpResponse })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be gateway-credit-cards creator or workspace owner' })
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: UpdateGatewayCreditCardsDto,
    @I18nLang() lang?: string
  ): Promise<IGatewayCreditCardsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.gatewayCreditCardsService.update(id, body, workspaceId, userId, lang);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Delete gateway-credit-cards by ID' })
  @ApiResponse({ status: 204, description: 'GatewayCreditCards deleted successfully' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be gateway-credit-cards creator or workspace owner' })
  async delete(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.gatewayCreditCardsService.delete(id, workspaceId, userId, lang);
  }

}