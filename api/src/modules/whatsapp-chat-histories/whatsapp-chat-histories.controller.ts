import { Body, Controller, Delete, Get, HttpCode, Post, Put, Req, UseGuards, Param, Query, UploadedFile, UseInterceptors, UploadedFiles } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiSecurity, ApiTags, ApiQuery, ApiConsumes, ApiBody, ApiParam } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { WhatsappChatHistoriesService } from "./whatsapp-chat-histories.service";
import { AuthGuard } from "@nestjs/passport";
import { I18nLang } from "nestjs-i18n";
import { CreateWhatsappChatHistoriesDto, UpdateWhatsappChatHistoriesDto, WhatsappChatHistoriesFilterDto } from "./dto";
import { IWhatsappChatHistoriesHttpResponse, IWhatsappChatHistoriessHttpResponse, IWhatsappChatHistoriesPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { getUploadService } from "src/utils/upload.utils";
import { STORAGE } from "src/common/constants/storage.constant";
import { ConfigService } from "@nestjs/config";
import { UploadServiceInterface } from "src/common/services/upload/upload-service.interface";

@ApiTags('WhatsappChatHistories')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('/whatsapp-chat-histories')
export class WhatsappChatHistoriesController {
  private readonly uploadService: UploadServiceInterface;

  constructor(
    private readonly whatsappChatHistoriesService: WhatsappChatHistoriesService,
    private readonly configService: ConfigService,
  ) {
    const UploadServiceClass = getUploadService(STORAGE);
    this.uploadService = new UploadServiceClass(this.configService);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Create a new whatsapp-chat-histories' })
  @ApiResponse({ status: 201, description: 'WhatsappChatHistories created successfully', type: IWhatsappChatHistoriesHttpResponse })
  async create(
    @Req() req: any,
    @Body() body: CreateWhatsappChatHistoriesDto,
    @I18nLang() lang?: string
  ): Promise<IWhatsappChatHistoriesHttpResponse> {
    const workspaceId = body.workspaceId || req.user.workspaceId;
    const createdBy = body.createdBy || req.user.userId;
    
    return this.whatsappChatHistoriesService.create(body, workspaceId, createdBy, lang);
  }

  @Get('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get all whatsapp-chat-historiess from workspace' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'filters', required: false, type: String, description: 'Filters with or and and conditions. Format: {"or": [{"field": "name", "value": "test"}], "and": [{"field": "status", "value": "active"}]}' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDir', required: false, type: String, description: 'Sort direction (asc or desc)', enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'WhatsappChatHistories retrieved successfully', type: IWhatsappChatHistoriesPaginatedHttpResponse })
  async findAll(
    @Req() req: any,
    @Query() query: WhatsappChatHistoriesFilterDto,
    @I18nLang() lang?: string
  ): Promise<IWhatsappChatHistoriesPaginatedHttpResponse | IWhatsappChatHistoriessHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const sort = query.sortBy && query.sortDir ? { field: query.sortBy, direction: query.sortDir } : undefined;
    return this.whatsappChatHistoriesService.findAll(workspaceId, lang, query.page, query.limit, query.filters, sort);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get whatsapp-chat-histories by ID' })
  @ApiResponse({ status: 200, description: 'WhatsappChatHistories retrieved successfully', type: IWhatsappChatHistoriesHttpResponse })
  async findById(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IWhatsappChatHistoriesHttpResponse> {
    const workspaceId = req.user.workspaceId;
    return this.whatsappChatHistoriesService.findById(id, workspaceId, lang);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Update whatsapp-chat-histories by ID' })
  @ApiResponse({ status: 200, description: 'WhatsappChatHistories updated successfully', type: IWhatsappChatHistoriesHttpResponse })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be whatsapp-chat-histories creator or workspace owner' })
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: UpdateWhatsappChatHistoriesDto,
    @I18nLang() lang?: string
  ): Promise<IWhatsappChatHistoriesHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.whatsappChatHistoriesService.update(id, body, workspaceId, userId, lang);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Delete whatsapp-chat-histories by ID' })
  @ApiResponse({ status: 204, description: 'WhatsappChatHistories deleted successfully' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be whatsapp-chat-histories creator or workspace owner' })
  async delete(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.whatsappChatHistoriesService.delete(id, workspaceId, userId, lang);
  }

}