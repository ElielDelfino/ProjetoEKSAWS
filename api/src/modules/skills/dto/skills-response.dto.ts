import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Skills } from "../models";

export class SkillsResponseDto extends IHttpResponse {
  @ApiProperty({
    type: Skills,
    description: 'The skills data'
  })
  data: Skills;

  constructor(statusCode: number, message: string, data: Skills) {
    super(statusCode, message);
    this.data = data;
  }
}


export class SkillsPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [Skills],
    description: 'The skills data'
  })
  data: Skills[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: Skills[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
