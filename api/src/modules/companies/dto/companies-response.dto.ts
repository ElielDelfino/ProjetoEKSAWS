import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Companies } from "../models";

export class CompaniesResponseDto extends IHttpResponse {
  @ApiProperty({
    type: Companies,
    description: 'The companies data'
  })
  data: Companies;

  constructor(statusCode: number, message: string, data: Companies) {
    super(statusCode, message);
    this.data = data;
  }
}


export class CompaniesPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [Companies],
    description: 'The companies data'
  })
  data: Companies[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: Companies[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
