import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { ProjectModules } from "../models";

export class ProjectModulesResponseDto extends IHttpResponse {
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


export class ProjectModulesPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [ProjectModules],
    description: 'The project-modules data'
  })
  data: ProjectModules[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: ProjectModules[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
