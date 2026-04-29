import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { HumanResources } from "../models";
import { HumanResourcesResponseDto } from "../dto";

export class IHumanResourcesHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: HumanResources,
    description: 'The human-resources data'
  })
  data: HumanResources;

  constructor(statusCode: number, message: string, data: HumanResources) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IHumanResourcessHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [HumanResources],
    description: 'Array of human-resources'
  })
  data: HumanResources[];

  constructor(statusCode: number, message: string, data: HumanResources[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IHumanResourcesPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [HumanResources],
    description: 'Array of human-resources'
  })
  data: HumanResources[];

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

  constructor(statusCode: number, message: string, data: HumanResources[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
