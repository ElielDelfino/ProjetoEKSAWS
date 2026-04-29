import { Body, Controller, Delete, Get, HttpCode, Post, Put, Req, UseGuards, Param, Query, UploadedFile, UseInterceptors, UploadedFiles } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiSecurity, ApiTags, ApiQuery, ApiConsumes, ApiBody, ApiParam } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { BankAccountsService } from "./bank-accounts.service";
import { AuthGuard } from "@nestjs/passport";
import { I18nLang } from "nestjs-i18n";
import { CreateBankAccountsDto, UpdateBankAccountsDto, BankAccountsFilterDto } from "./dto";
import { IBankAccountsHttpResponse, IBankAccountssHttpResponse, IBankAccountsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { getUploadService } from "src/utils/upload.utils";
import { STORAGE } from "src/common/constants/storage.constant";
import { ConfigService } from "@nestjs/config";
import { UploadServiceInterface } from "src/common/services/upload/upload-service.interface";

@ApiTags('BankAccounts')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('/bank-accounts')
export class BankAccountsController {
  private readonly uploadService: UploadServiceInterface;

  constructor(
    private readonly bankAccountsService: BankAccountsService,
    private readonly configService: ConfigService,
  ) {
    const UploadServiceClass = getUploadService(STORAGE);
    this.uploadService = new UploadServiceClass(this.configService);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Create a new bank-accounts' })
  @ApiResponse({ status: 201, description: 'BankAccounts created successfully', type: IBankAccountsHttpResponse })
  async create(
    @Req() req: any,
    @Body() body: CreateBankAccountsDto,
    @I18nLang() lang?: string
  ): Promise<IBankAccountsHttpResponse> {
    const workspaceId = body.workspaceId || req.user.workspaceId;
    const createdBy = body.createdBy || req.user.userId;
    
    return this.bankAccountsService.create(body, workspaceId, createdBy, lang);
  }

  @Get('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get all bank-accountss from workspace' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'filters', required: false, type: String, description: 'Filters with or and and conditions. Format: {"or": [{"field": "name", "value": "test"}], "and": [{"field": "status", "value": "active"}]}' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDir', required: false, type: String, description: 'Sort direction (asc or desc)', enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'BankAccounts retrieved successfully', type: IBankAccountsPaginatedHttpResponse })
  async findAll(
    @Req() req: any,
    @Query() query: BankAccountsFilterDto,
    @I18nLang() lang?: string
  ): Promise<IBankAccountsPaginatedHttpResponse | IBankAccountssHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const sort = query.sortBy && query.sortDir ? { field: query.sortBy, direction: query.sortDir } : undefined;
    return this.bankAccountsService.findAll(workspaceId, lang, query.page, query.limit, query.filters, sort);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get bank-accounts by ID' })
  @ApiResponse({ status: 200, description: 'BankAccounts retrieved successfully', type: IBankAccountsHttpResponse })
  async findById(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IBankAccountsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    return this.bankAccountsService.findById(id, workspaceId, lang);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Update bank-accounts by ID' })
  @ApiResponse({ status: 200, description: 'BankAccounts updated successfully', type: IBankAccountsHttpResponse })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be bank-accounts creator or workspace owner' })
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: UpdateBankAccountsDto,
    @I18nLang() lang?: string
  ): Promise<IBankAccountsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.bankAccountsService.update(id, body, workspaceId, userId, lang);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Delete bank-accounts by ID' })
  @ApiResponse({ status: 204, description: 'BankAccounts deleted successfully' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be bank-accounts creator or workspace owner' })
  async delete(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.bankAccountsService.delete(id, workspaceId, userId, lang);
  }

}