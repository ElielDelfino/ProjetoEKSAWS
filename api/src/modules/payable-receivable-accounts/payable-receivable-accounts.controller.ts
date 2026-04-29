import { Body, Controller, Delete, Get, HttpCode, Post, Put, Req, UseGuards, Param, Query, UploadedFile, UseInterceptors, UploadedFiles } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiSecurity, ApiTags, ApiQuery, ApiConsumes, ApiBody, ApiParam } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { PayableReceivableAccountsService } from "./payable-receivable-accounts.service";
import { AuthGuard } from "@nestjs/passport";
import { I18nLang } from "nestjs-i18n";
import { CreatePayableReceivableAccountsDto, UpdatePayableReceivableAccountsDto, PayableReceivableAccountsFilterDto } from "./dto";
import { IPayableReceivableAccountsHttpResponse, IPayableReceivableAccountssHttpResponse, IPayableReceivableAccountsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { getUploadService } from "src/utils/upload.utils";
import { STORAGE } from "src/common/constants/storage.constant";
import { ConfigService } from "@nestjs/config";
import { UploadServiceInterface } from "src/common/services/upload/upload-service.interface";

@ApiTags('PayableReceivableAccounts')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('/payable-receivable-accounts')
export class PayableReceivableAccountsController {
  private readonly uploadService: UploadServiceInterface;

  constructor(
    private readonly payableReceivableAccountsService: PayableReceivableAccountsService,
    private readonly configService: ConfigService,
  ) {
    const UploadServiceClass = getUploadService(STORAGE);
    this.uploadService = new UploadServiceClass(this.configService);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Create a new payable-receivable-accounts' })
  @ApiResponse({ status: 201, description: 'PayableReceivableAccounts created successfully', type: IPayableReceivableAccountsHttpResponse })
  async create(
    @Req() req: any,
    @Body() body: CreatePayableReceivableAccountsDto,
    @I18nLang() lang?: string
  ): Promise<IPayableReceivableAccountsHttpResponse> {
    const workspaceId = body.workspaceId || req.user.workspaceId;
    const createdBy = body.createdBy || req.user.userId;
    
    return this.payableReceivableAccountsService.create(body, workspaceId, createdBy, lang);
  }

  @Get('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get all payable-receivable-accountss from workspace' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'filters', required: false, type: String, description: 'Filters with or and and conditions. Format: {"or": [{"field": "name", "value": "test"}], "and": [{"field": "status", "value": "active"}]}' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDir', required: false, type: String, description: 'Sort direction (asc or desc)', enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'PayableReceivableAccounts retrieved successfully', type: IPayableReceivableAccountsPaginatedHttpResponse })
  async findAll(
    @Req() req: any,
    @Query() query: PayableReceivableAccountsFilterDto,
    @I18nLang() lang?: string
  ): Promise<IPayableReceivableAccountsPaginatedHttpResponse | IPayableReceivableAccountssHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const sort = query.sortBy && query.sortDir ? { field: query.sortBy, direction: query.sortDir } : undefined;
    return this.payableReceivableAccountsService.findAll(workspaceId, lang, query.page, query.limit, query.filters, sort);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get payable-receivable-accounts by ID' })
  @ApiResponse({ status: 200, description: 'PayableReceivableAccounts retrieved successfully', type: IPayableReceivableAccountsHttpResponse })
  async findById(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IPayableReceivableAccountsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    return this.payableReceivableAccountsService.findById(id, workspaceId, lang);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Update payable-receivable-accounts by ID' })
  @ApiResponse({ status: 200, description: 'PayableReceivableAccounts updated successfully', type: IPayableReceivableAccountsHttpResponse })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be payable-receivable-accounts creator or workspace owner' })
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: UpdatePayableReceivableAccountsDto,
    @I18nLang() lang?: string
  ): Promise<IPayableReceivableAccountsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.payableReceivableAccountsService.update(id, body, workspaceId, userId, lang);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Delete payable-receivable-accounts by ID' })
  @ApiResponse({ status: 204, description: 'PayableReceivableAccounts deleted successfully' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be payable-receivable-accounts creator or workspace owner' })
  async delete(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.payableReceivableAccountsService.delete(id, workspaceId, userId, lang);
  }

}