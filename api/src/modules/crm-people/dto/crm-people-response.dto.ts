import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { CrmPeople } from "../models";

export class CrmPeopleResponseDto extends IHttpResponse {
  @ApiProperty({
    type: CrmPeople,
    description: 'The crm-people data'
  })
  data: CrmPeople;

  constructor(statusCode: number, message: string, data: CrmPeople) {
    super(statusCode, message);
    this.data = data;
  }
}


export class CrmPeoplePaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [CrmPeople],
    description: 'The crm-people data'
  })
  data: CrmPeople[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: CrmPeople[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
