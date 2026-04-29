import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Jobs } from "../models";

export class JobsResponseDto extends IHttpResponse {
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


export class JobsPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [Jobs],
    description: 'The jobs data'
  })
  data: Jobs[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: Jobs[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
