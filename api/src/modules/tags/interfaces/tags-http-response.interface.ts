import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Tags } from "../models";
import { TagsResponseDto } from "../dto";

export class ITagsHttpResponse extends IHttpResponse {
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

export class ITagssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Tags],
    description: 'Array of tags'
  })
  data: Tags[];

  constructor(statusCode: number, message: string, data: Tags[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class ITagsPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Tags],
    description: 'Array of tags'
  })
  data: Tags[];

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

  constructor(statusCode: number, message: string, data: Tags[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
