import { Body, Controller, Delete, Get, HttpCode, Post, Put, Req, UseGuards, Param, Query, UploadedFile, UseInterceptors, UploadedFiles } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiSecurity, ApiTags, ApiQuery, ApiConsumes, ApiBody, ApiParam } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { StockOutsService } from "./stock-outs.service";
import { AuthGuard } from "@nestjs/passport";
import { I18nLang } from "nestjs-i18n";
import { CreateStockOutsDto, UpdateStockOutsDto, StockOutsFilterDto } from "./dto";
import { IStockOutsHttpResponse, IStockOutssHttpResponse, IStockOutsPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { getUploadService } from "src/utils/upload.utils";
import { STORAGE } from "src/common/constants/storage.constant";
import { ConfigService } from "@nestjs/config";
import { UploadServiceInterface } from "src/common/services/upload/upload-service.interface";

@ApiTags('StockOuts')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('/stock-outs')
export class StockOutsController {
  private readonly uploadService: UploadServiceInterface;

  constructor(
    private readonly stockOutsService: StockOutsService,
    private readonly configService: ConfigService,
  ) {
    const UploadServiceClass = getUploadService(STORAGE);
    this.uploadService = new UploadServiceClass(this.configService);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Create a new stock-outs' })
  @ApiResponse({ status: 201, description: 'StockOuts created successfully', type: IStockOutsHttpResponse })
  async create(
    @Req() req: any,
    @Body() body: CreateStockOutsDto,
    @I18nLang() lang?: string
  ): Promise<IStockOutsHttpResponse> {
    const workspaceId = body.workspaceId || req.user.workspaceId;
    const createdBy = body.createdBy || req.user.userId;
    
    return this.stockOutsService.create(body, workspaceId, createdBy, lang);
  }

  @Get('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get all stock-outss from workspace' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'filters', required: false, type: String, description: 'Filters with or and and conditions. Format: {"or": [{"field": "name", "value": "test"}], "and": [{"field": "status", "value": "active"}]}' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDir', required: false, type: String, description: 'Sort direction (asc or desc)', enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'StockOuts retrieved successfully', type: IStockOutsPaginatedHttpResponse })
  async findAll(
    @Req() req: any,
    @Query() query: StockOutsFilterDto,
    @I18nLang() lang?: string
  ): Promise<IStockOutsPaginatedHttpResponse | IStockOutssHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const sort = query.sortBy && query.sortDir ? { field: query.sortBy, direction: query.sortDir } : undefined;
    return this.stockOutsService.findAll(workspaceId, lang, query.page, query.limit, query.filters, sort);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get stock-outs by ID' })
  @ApiResponse({ status: 200, description: 'StockOuts retrieved successfully', type: IStockOutsHttpResponse })
  async findById(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IStockOutsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    return this.stockOutsService.findById(id, workspaceId, lang);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Update stock-outs by ID' })
  @ApiResponse({ status: 200, description: 'StockOuts updated successfully', type: IStockOutsHttpResponse })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be stock-outs creator or workspace owner' })
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: UpdateStockOutsDto,
    @I18nLang() lang?: string
  ): Promise<IStockOutsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.stockOutsService.update(id, body, workspaceId, userId, lang);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Delete stock-outs by ID' })
  @ApiResponse({ status: 204, description: 'StockOuts deleted successfully' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be stock-outs creator or workspace owner' })
  async delete(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.stockOutsService.delete(id, workspaceId, userId, lang);
  }

  @Post(':id/upload/:field')
  @UseInterceptors(FilesInterceptor('files', 10)) // Máximo 10 arquivos
  @ApiSecurity('jwt')
  @ApiOperation({ 
    summary: 'Upload multiple files',
    description: 'Upload multiple files to a specific field of a stock-outs. The files will be stored and the stock-outs will be updated with the file information. You can specify which existing files to keep.'
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Multiple files upload with optional keep files list',
    type: 'multipart/form-data',
    schema: {
      type: 'object',
      properties: {
        files: {
          type: 'array',
          items: {
            type: 'string',
            format: 'binary'
          },
          description: 'Files to upload'
        },
        keepFiles: {
          type: 'string',
          description: 'JSON string of array of objects with name and url of files to keep: [{"name": "file1.jpg", "url": "http://..."}]'
        }
      },
      required: ['files']
    }
  })
  @ApiResponse({ status: 200, description: 'File uploaded successfully', type: IStockOutsHttpResponse })
  @ApiResponse({ status: 400, description: 'Bad request - No files provided or invalid keepFiles format' })
  @ApiResponse({ status: 404, description: 'StockOuts not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiParam({name: 'id',description: 'StockOuts ID', example: '123', type: 'string' })
  @ApiParam({name: 'field',description: 'Field name where the files will be stored (e.g., gallery, documents, images)', example: 'gallery', type: 'string' })
  async uploadMultipleFiles(
    @Req() req: any,
    @Param('id') id: string,
    @Param('field') field: string,
    @UploadedFiles() files: Express.Multer.File[],
    @Body('keepFiles') keepFilesString?: string,
    @I18nLang() lang?: string
  ): Promise<IStockOutsHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;

    const keepFilesArray = JSON.parse(keepFilesString || '[]');
    const keepFiles = keepFilesArray
      .filter(item => item && typeof item === 'object' && item.url)
      .map(item => item.url.split('/').pop());

    const path = `/stock-outs/${id}/${field}`;
    
    // Gera nomes únicos para os arquivos baseados no timestamp e nome original
    const fileNames = files.map((file, index) => {
      const timestamp = Date.now();
      const extension = file.originalname.split('.').pop() || '';
      return `${field}_${timestamp}_${index}.${extension}`;
    });

    // Upload dos arquivos
    const urls = await this.uploadService.uploadMultipleFiles(files, path, fileNames, keepFiles);

    // Cria array de objetos com name e url para cada arquivo
    const fileData = files.map((file, index) => ({
      name: file.originalname || '',
      url: urls[index]
    }));

    const updateData = { [field]: [...(keepFilesArray || []), ...fileData] };

    return this.stockOutsService.update(id, updateData, workspaceId, userId, lang);
  }
}