import { Body, Controller, Delete, Get, HttpCode, Post, Put, Req, UseGuards, Param, Query, UploadedFile, UseInterceptors, UploadedFiles } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiSecurity, ApiTags, ApiQuery, ApiConsumes, ApiBody, ApiParam } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { WhatsappGroupsService } from "./whatsapp-groups.service";
import { AuthGuard } from "@nestjs/passport";
import { I18nLang } from "nestjs-i18n";
import { CreateWhatsappGroupsDto, UpdateWhatsappGroupsDto, WhatsappGroupsFilterDto } from "./dto";
import { IWhatsappGroupsHttpResponse, IWhatsappGroupssHttpResponse, IWhatsappGroupsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { getUploadService } from "src/utils/upload.utils";
import { STORAGE } from "src/common/constants/storage.constant";
import { ConfigService } from "@nestjs/config";
import { UploadServiceInterface } from "src/common/services/upload/upload-service.interface";

@ApiTags('WhatsappGroups')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('/whatsapp-groups')
export class WhatsappGroupsController {
  private readonly uploadService: UploadServiceInterface;

  constructor(
    private readonly whatsappGroupsService: WhatsappGroupsService,
    private readonly configService: ConfigService,
  ) {
    const UploadServiceClass = getUploadService(STORAGE);
    this.uploadService = new UploadServiceClass(this.configService);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Create a new whatsapp-groups' })
  @ApiResponse({ status: 201, description: 'WhatsappGroups created successfully', type: IWhatsappGroupsHttpResponse })
  async create(
    @Req() req: any,
    @Body() body: CreateWhatsappGroupsDto,
    @I18nLang() lang?: string
  ): Promise<IWhatsappGroupsHttpResponse> {
    const workspaceId = body.workspaceId || req.user.workspaceId;
    const createdBy = body.createdBy || req.user.userId;
    
    return this.whatsappGroupsService.create(body, workspaceId, createdBy, lang);
  }

  @Get('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get all whatsapp-groupss from workspace' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'filters', required: false, type: String, description: 'Filters with or and and conditions. Format: {"or": [{"field": "name", "value": "test"}], "and": [{"field": "status", "value": "active"}]}' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDir', required: false, type: String, description: 'Sort direction (asc or desc)', enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'WhatsappGroups retrieved successfully', type: IWhatsappGroupsPaginatedHttpResponse })
  async findAll(
    @Req() req: any,
    @Query() query: WhatsappGroupsFilterDto,
    @I18nLang() lang?: string
  ): Promise<IWhatsappGroupsPaginatedHttpResponse | IWhatsappGroupssHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const sort = query.sortBy && query.sortDir ? { field: query.sortBy, direction: query.sortDir } : undefined;
    return this.whatsappGroupsService.findAll(workspaceId, lang, query.page, query.limit, query.filters, sort);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get whatsapp-groups by ID' })
  @ApiResponse({ status: 200, description: 'WhatsappGroups retrieved successfully', type: IWhatsappGroupsHttpResponse })
  async findById(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IWhatsappGroupsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    return this.whatsappGroupsService.findById(id, workspaceId, lang);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Update whatsapp-groups by ID' })
  @ApiResponse({ status: 200, description: 'WhatsappGroups updated successfully', type: IWhatsappGroupsHttpResponse })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be whatsapp-groups creator or workspace owner' })
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: UpdateWhatsappGroupsDto,
    @I18nLang() lang?: string
  ): Promise<IWhatsappGroupsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.whatsappGroupsService.update(id, body, workspaceId, userId, lang);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Delete whatsapp-groups by ID' })
  @ApiResponse({ status: 204, description: 'WhatsappGroups deleted successfully' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be whatsapp-groups creator or workspace owner' })
  async delete(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.whatsappGroupsService.delete(id, workspaceId, userId, lang);
  }

}