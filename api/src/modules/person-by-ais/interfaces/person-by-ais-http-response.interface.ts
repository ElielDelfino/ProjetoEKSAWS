import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { PersonByAis } from "../models";
import { PersonByAisResponseDto } from "../dto";

export class IPersonByAisHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: PersonByAis,
    description: 'The person-by-ais data'
  })
  data: PersonByAis;

  constructor(statusCode: number, message: string, data: PersonByAis) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IPersonByAissHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [PersonByAis],
    description: 'Array of person-by-ais'
  })
  data: PersonByAis[];

  constructor(statusCode: number, message: string, data: PersonByAis[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IPersonByAisPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [PersonByAis],
    description: 'Array of person-by-ais'
  })
  data: PersonByAis[];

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

  constructor(statusCode: number, message: string, data: PersonByAis[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
