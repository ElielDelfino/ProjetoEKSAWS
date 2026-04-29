import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { ProjectLists } from "../models";

export class ProjectListsResponseDto extends IHttpResponse {
  @ApiProperty({
    type: ProjectLists,
    description: 'The project-lists data'
  })
  data: ProjectLists;

  constructor(statusCode: number, message: string, data: ProjectLists) {
    super(statusCode, message);
    this.data = data;
  }
}


export class ProjectListsPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [ProjectLists],
    description: 'The project-lists data'
  })
  data: ProjectLists[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: ProjectLists[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
