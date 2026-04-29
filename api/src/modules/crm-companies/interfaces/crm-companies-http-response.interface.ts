import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { CrmCompanies } from "../models";
import { CrmCompaniesResponseDto } from "../dto";

export class ICrmCompaniesHttpResponse extends IHttpResponse {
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

export class ICrmCompaniessHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [CrmCompanies],
    description: 'Array of crm-companies'
  })
  data: CrmCompanies[];

  constructor(statusCode: number, message: string, data: CrmCompanies[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class ICrmCompaniesPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [CrmCompanies],
    description: 'Array of crm-companies'
  })
  data: CrmCompanies[];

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

  constructor(statusCode: number, message: string, data: CrmCompanies[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
