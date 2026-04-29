import { Body, Controller, Delete, Get, HttpCode, Post, Put, Req, UseGuards, Param, Query, UploadedFile, UseInterceptors, UploadedFiles } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiSecurity, ApiTags, ApiQuery, ApiConsumes, ApiBody, ApiParam } from "@nestjs/swagger";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { CompaniesService } from "./companies.service";
import { AuthGuard } from "@nestjs/passport";
import { I18nLang } from "nestjs-i18n";
import { CreateCompaniesDto, UpdateCompaniesDto, CompaniesFilterDto } from "./dto";
import { ICompaniesHttpResponse, ICompaniessHttpResponse, ICompaniesPaginatedHttpResponse } from "./interfaces";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { getUploadService } from "src/utils/upload.utils";
import { STORAGE } from "src/common/constants/storage.constant";
import { ConfigService } from "@nestjs/config";
import { UploadServiceInterface } from "src/common/services/upload/upload-service.interface";

@ApiTags('Companies')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('/companies')
export class CompaniesController {
  private readonly uploadService: UploadServiceInterface;

  constructor(
    private readonly companiesService: CompaniesService,
    private readonly configService: ConfigService,
  ) {
    const UploadServiceClass = getUploadService(STORAGE);
    this.uploadService = new UploadServiceClass(this.configService);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Create a new companies' })
  @ApiResponse({ status: 201, description: 'Companies created successfully', type: ICompaniesHttpResponse })
  async create(
    @Req() req: any,
    @Body() body: CreateCompaniesDto,
    @I18nLang() lang?: string
  ): Promise<ICompaniesHttpResponse> {
    const workspaceId = body.workspaceId || req.user.workspaceId;
    const createdBy = body.createdBy || req.user.userId;
    
    return this.companiesService.create(body, workspaceId, createdBy, lang);
  }

  @Get('')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get all companiess from workspace' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'filters', required: false, type: String, description: 'Filters with or and and conditions. Format: {"or": [{"field": "name", "value": "test"}], "and": [{"field": "status", "value": "active"}]}' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDir', required: false, type: String, description: 'Sort direction (asc or desc)', enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'Companies retrieved successfully', type: ICompaniesPaginatedHttpResponse })
  async findAll(
    @Req() req: any,
    @Query() query: CompaniesFilterDto,
    @I18nLang() lang?: string
  ): Promise<ICompaniesPaginatedHttpResponse | ICompaniessHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const sort = query.sortBy && query.sortDir ? { field: query.sortBy, direction: query.sortDir } : undefined;
    return this.companiesService.findAll(workspaceId, lang, query.page, query.limit, query.filters, sort);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Get companies by ID' })
  @ApiResponse({ status: 200, description: 'Companies retrieved successfully', type: ICompaniesHttpResponse })
  async findById(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<ICompaniesHttpResponse> {
    const workspaceId = req.user.workspaceId;
    return this.companiesService.findById(id, workspaceId, lang);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Update companies by ID' })
  @ApiResponse({ status: 200, description: 'Companies updated successfully', type: ICompaniesHttpResponse })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be companies creator or workspace owner' })
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: UpdateCompaniesDto,
    @I18nLang() lang?: string
  ): Promise<ICompaniesHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.companiesService.update(id, body, workspaceId, userId, lang);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiSecurity('jwt')
  @ApiOperation({ summary: 'Delete companies by ID' })
  @ApiResponse({ status: 204, description: 'Companies deleted successfully' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions - user must be companies creator or workspace owner' })
  async delete(
    @Req() req: any,
    @Param('id') id: string,
    @I18nLang() lang?: string
  ): Promise<IHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;
    return this.companiesService.delete(id, workspaceId, userId, lang);
  }

  @Post(':id/upload/:field')
  @UseInterceptors(FilesInterceptor('files', 10)) // Máximo 10 arquivos
  @ApiSecurity('jwt')
  @ApiOperation({ 
    summary: 'Upload multiple files',
    description: 'Upload multiple files to a specific field of a companies. The files will be stored and the companies will be updated with the file information. You can specify which existing files to keep.'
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
  @ApiResponse({ status: 200, description: 'File uploaded successfully', type: ICompaniesHttpResponse })
  @ApiResponse({ status: 400, description: 'Bad request - No files provided or invalid keepFiles format' })
  @ApiResponse({ status: 404, description: 'Companies not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiParam({name: 'id',description: 'Companies ID', example: '123', type: 'string' })
  @ApiParam({name: 'field',description: 'Field name where the files will be stored (e.g., gallery, documents, images)', example: 'gallery', type: 'string' })
  async uploadMultipleFiles(
    @Req() req: any,
    @Param('id') id: string,
    @Param('field') field: string,
    @UploadedFiles() files: Express.Multer.File[],
    @Body('keepFiles') keepFilesString?: string,
    @I18nLang() lang?: string
  ): Promise<ICompaniesHttpResponse> {
    const workspaceId = req.user.workspaceId;
    const userId = req.user.userId;

    const keepFilesArray = JSON.parse(keepFilesString || '[]');
    const keepFiles = keepFilesArray
      .filter(item => item && typeof item === 'object' && item.url)
      .map(item => item.url.split('/').pop());

    const path = `/companies/${id}/${field}`;
    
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

    return this.companiesService.update(id, updateData, workspaceId, userId, lang);
  }
}