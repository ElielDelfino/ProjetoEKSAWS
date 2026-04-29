import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Services } from "../models";
import { ServicesResponseDto } from "../dto";

export class IServicesHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: Services,
    description: 'The services data'
  })
  data: Services;

  constructor(statusCode: number, message: string, data: Services) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IServicessHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Services],
    description: 'Array of services'
  })
  data: Services[];

  constructor(statusCode: number, message: string, data: Services[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IServicesPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Services],
    description: 'Array of services'
  })
  data: Services[];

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

  constructor(statusCode: number, message: string, data: Services[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
