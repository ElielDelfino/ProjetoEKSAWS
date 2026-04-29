import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { HumanResources } from "../models";

export class HumanResourcesResponseDto extends IHttpResponse {
  @ApiProperty({
    type: HumanResources,
    description: 'The human-resources data'
  })
  data: HumanResources;

  constructor(statusCode: number, message: string, data: HumanResources) {
    super(statusCode, message);
    this.data = data;
  }
}


export class HumanResourcesPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [HumanResources],
    description: 'The human-resources data'
  })
  data: HumanResources[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: HumanResources[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
