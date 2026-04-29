import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { ProjectLists } from "../models";
import { ProjectListsResponseDto } from "../dto";

export class IProjectListsHttpResponse extends IHttpResponse {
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

export class IProjectListssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [ProjectLists],
    description: 'Array of project-lists'
  })
  data: ProjectLists[];

  constructor(statusCode: number, message: string, data: ProjectLists[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IProjectListsPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [ProjectLists],
    description: 'Array of project-lists'
  })
  data: ProjectLists[];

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

  constructor(statusCode: number, message: string, data: ProjectLists[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
