import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { JobPositions } from "../models";
import { JobPositionsResponseDto } from "../dto";

export class IJobPositionsHttpResponse extends IHttpResponse {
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

export class IJobPositionssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [JobPositions],
    description: 'Array of job-positions'
  })
  data: JobPositions[];

  constructor(statusCode: number, message: string, data: JobPositions[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IJobPositionsPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [JobPositions],
    description: 'Array of job-positions'
  })
  data: JobPositions[];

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

  constructor(statusCode: number, message: string, data: JobPositions[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
