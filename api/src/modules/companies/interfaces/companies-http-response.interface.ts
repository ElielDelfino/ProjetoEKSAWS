import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Companies } from "../models";
import { CompaniesResponseDto } from "../dto";

export class ICompaniesHttpResponse extends IHttpResponse {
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

export class ICompaniessHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Companies],
    description: 'Array of companies'
  })
  data: Companies[];

  constructor(statusCode: number, message: string, data: Companies[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class ICompaniesPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Companies],
    description: 'Array of companies'
  })
  data: Companies[];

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

  constructor(statusCode: number, message: string, data: Companies[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
