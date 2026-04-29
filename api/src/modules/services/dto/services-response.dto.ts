import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Services } from "../models";

export class ServicesResponseDto extends IHttpResponse {
  @ApiProperty({
    type: Services,
    description: 'The services data'
  })
  data: Services;

  constructor(statusCode: number, message: string, data: Services) {
    super(statusCode, message);
    this.data = data;
  }
}


export class ServicesPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [Services],
    description: 'The services data'
  })
  data: Services[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: Services[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
