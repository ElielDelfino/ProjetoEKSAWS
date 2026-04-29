import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Projects } from "../models";

export class ProjectsResponseDto extends IHttpResponse {
  @ApiProperty({
    type: Projects,
    description: 'The projects data'
  })
  data: Projects;

  constructor(statusCode: number, message: string, data: Projects) {
    super(statusCode, message);
    this.data = data;
  }
}


export class ProjectsPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [Projects],
    description: 'The projects data'
  })
  data: Projects[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: Projects[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
