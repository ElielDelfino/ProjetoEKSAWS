import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { People } from "../models";
import { PeopleResponseDto } from "../dto";

export class IPeopleHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: People,
    description: 'The people data'
  })
  data: People;

  constructor(statusCode: number, message: string, data: People) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IPeoplesHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [People],
    description: 'Array of people'
  })
  data: People[];

  constructor(statusCode: number, message: string, data: People[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IPeoplePaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [People],
    description: 'Array of people'
  })
  data: People[];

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

  constructor(statusCode: number, message: string, data: People[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
