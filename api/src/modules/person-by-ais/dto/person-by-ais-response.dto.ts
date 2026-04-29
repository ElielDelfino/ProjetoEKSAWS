import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { PersonByAis } from "../models";

export class PersonByAisResponseDto extends IHttpResponse {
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


export class PersonByAisPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [PersonByAis],
    description: 'The person-by-ais data'
  })
  data: PersonByAis[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: PersonByAis[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
