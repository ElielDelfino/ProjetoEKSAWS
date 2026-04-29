import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { JobPositions } from "../models";

export class JobPositionsResponseDto extends IHttpResponse {
  @ApiProperty({
    type: JobPositions,
    description: 'The job-positions data'
  })
  data: JobPositions;

  constructor(statusCode: number, message: string, data: JobPositions) {
    super(statusCode, message);
    this.data = data;
  }
}


export class JobPositionsPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [JobPositions],
    description: 'The job-positions data'
  })
  data: JobPositions[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: JobPositions[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
