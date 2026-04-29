import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Skills } from "../models";
import { SkillsResponseDto } from "../dto";

export class ISkillsHttpResponse extends IHttpResponse {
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

export class ISkillssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Skills],
    description: 'Array of skills'
  })
  data: Skills[];

  constructor(statusCode: number, message: string, data: Skills[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class ISkillsPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Skills],
    description: 'Array of skills'
  })
  data: Skills[];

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

  constructor(statusCode: number, message: string, data: Skills[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
