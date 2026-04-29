import { Body, Controller, Delete, Get, HttpCode, Post, Put, Req, UseGuards, Param, Query, UploadedFile, UseInterceptors, UploadedFiles } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiSecurity, ApiTags, ApiQuery, ApiConsumes, ApiBody, ApiParam } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { TagsService } from "./tags.service";
import { AuthGuard } from "@nestjs/passport";
import { I18nLang } from "nestjs-i18n";
import { CreateTagsDto, UpdateTagsDto, TagsFilterDto } from "./dto";
import { ITagsHttpResponse, ITagssHttpResponse, ITagsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { getUploadService } from "src/utils/upload.utils";
import { STORAGE } from "src/common/constants/storage.constant";
import { ConfigService } from "@nestjs/config";
import { UploadServiceInterface } from "src/common/services/upload/upload-service.interface";

@ApiTags('Tags')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('/tags')
export class TagsController {
  private readonly uploadService: UploadServiceInterface;

  constructor(
    private readonly tagsService: TagsService,
    private readonly configService: ConfigService,
  ) {
    const UploadServiceClass = getUploadService(STORAGE);
    this.uploadService = new UploadServiceClass(this.configService);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Create a new tags' })
  @ApiResponse({ status: 201, description: 'Tags created successfully', type: ITagsHttpResponse })
  async create(
    @Req() req: any,
    @Body() body: CreateTagsDto,
    @I18nLang() lang?: string
  ): Promise<ITagsHttpResponse> {
    const workspaceId = body.workspaceId || req.user.workspaceId;
    const createdBy = body.createdBy || req.user.userId;
    
    return this.tagsService.create(body, workspaceId, createdBy, lang);
  }

  @Get('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get all tagss from workspace' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'filters', required: false, type: String, description: 'Filters with or and and conditions. Format: {"or": [{"field": "name", "value": "test"}], "and": [{"field": "status", "value": "active"}]}' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDir', required: false, type: String, description: 'Sort direction (asc or desc)', enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'Tags retrieved successfully', type: ITagsPaginatedHttpResponse })
  async findAll(
    @Req() req: any,
    @Query() query: TagsFilterDto,
    @I18nLang() lang?: string
  ): Promise<ITagsPaginatedHttpResponse | ITagssHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const sort = query.sortBy && query.sortDir ? { field: query.sortBy, direction: query.sortDir } : undefined;
    return this.tagsService.findAll(workspaceId, lang, query.page, query.limit, query.filters, sort);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get tags by ID' })
  @ApiResponse({ status: 200, description: 'Tags retrieved successfully', type: ITagsHttpResponse })
  async findById(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<ITagsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    return this.tagsService.findById(id, workspaceId, lang);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Update tags by ID' })
  @ApiResponse({ status: 200, description: 'Tags updated successfully', type: ITagsHttpResponse })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be tags creator or workspace owner' })
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: UpdateTagsDto,
    @I18nLang() lang?: string
  ): Promise<ITagsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.tagsService.update(id, body, workspaceId, userId, lang);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Delete tags by ID' })
  @ApiResponse({ status: 204, description: 'Tags deleted successfully' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be tags creator or workspace owner' })
  async delete(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.tagsService.delete(id, workspaceId, userId, lang);
  }

}