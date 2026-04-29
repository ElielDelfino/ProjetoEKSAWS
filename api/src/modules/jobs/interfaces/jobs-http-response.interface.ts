import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Jobs } from "../models";
import { JobsResponseDto } from "../dto";

export class IJobsHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: Jobs,
    description: 'The jobs data'
  })
  data: Jobs;

  constructor(statusCode: number, message: string, data: Jobs) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IJobssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Jobs],
    description: 'Array of jobs'
  })
  data: Jobs[];

  constructor(statusCode: number, message: string, data: Jobs[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IJobsPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Jobs],
    description: 'Array of jobs'
  })
  data: Jobs[];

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

  constructor(statusCode: number, message: string, data: Jobs[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
