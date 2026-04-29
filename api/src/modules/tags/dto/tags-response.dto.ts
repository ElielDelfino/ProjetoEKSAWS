import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Tags } from "../models";

export class TagsResponseDto extends IHttpResponse {
  @ApiProperty({
    type: Tags,
    description: 'The tags data'
  })
  data: Tags;

  constructor(statusCode: number, message: string, data: Tags) {
    super(statusCode, message);
    this.data = data;
  }
}


export class TagsPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [Tags],
    description: 'The tags data'
  })
  data: Tags[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: Tags[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
