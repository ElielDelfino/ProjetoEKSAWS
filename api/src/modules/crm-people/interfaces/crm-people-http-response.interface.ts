import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { CrmPeople } from "../models";
import { CrmPeopleResponseDto } from "../dto";

export class ICrmPeopleHttpResponse extends IHttpResponse {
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

export class ICrmPeoplesHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [CrmPeople],
    description: 'Array of crm-people'
  })
  data: CrmPeople[];

  constructor(statusCode: number, message: string, data: CrmPeople[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class ICrmPeoplePaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [CrmPeople],
    description: 'Array of crm-people'
  })
  data: CrmPeople[];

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

  constructor(statusCode: number, message: string, data: CrmPeople[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
