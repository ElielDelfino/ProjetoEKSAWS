import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { ProjectModules } from "../models";
import { ProjectModulesResponseDto } from "../dto";

export class IProjectModulesHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: ProjectModules,
    description: 'The project-modules data'
  })
  data: ProjectModules;

  constructor(statusCode: number, message: string, data: ProjectModules) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IProjectModulessHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [ProjectModules],
    description: 'Array of project-modules'
  })
  data: ProjectModules[];

  constructor(statusCode: number, message: string, data: ProjectModules[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IProjectModulesPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [ProjectModules],
    description: 'Array of project-modules'
  })
  data: ProjectModules[];

  @ApiProperty({
    description: 'Total number of items'
  })
  total: number;

  @ApiProperty({
    description: 'Current page number'
  })
  page: number;

  @ApiProperty({
    description: 'Number of items per page'
  })
  limit: number;

  constructor(statusCode: number, message: string, data: ProjectModules[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
