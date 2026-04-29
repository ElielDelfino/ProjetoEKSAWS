import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { CrmCompanies } from "../models";

export class CrmCompaniesResponseDto extends IHttpResponse {
  @ApiProperty({
    type: CrmCompanies,
    description: 'The crm-companies data'
  })
  data: CrmCompanies;

  constructor(statusCode: number, message: string, data: CrmCompanies) {
    super(statusCode, message);
    this.data = data;
  }
}


export class CrmCompaniesPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [CrmCompanies],
    description: 'The crm-companies data'
  })
  data: CrmCompanies[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: CrmCompanies[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
