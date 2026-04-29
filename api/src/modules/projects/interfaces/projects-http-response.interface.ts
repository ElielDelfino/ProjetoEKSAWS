import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Projects } from "../models";
import { ProjectsResponseDto } from "../dto";

export class IProjectsHttpResponse extends IHttpResponse {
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

export class IProjectssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Projects],
    description: 'Array of projects'
  })
  data: Projects[];

  constructor(statusCode: number, message: string, data: Projects[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IProjectsPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Projects],
    description: 'Array of projects'
  })
  data: Projects[];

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

  constructor(statusCode: number, message: string, data: Projects[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
