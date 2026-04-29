import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Carts } from "../models";
import { CartsResponseDto } from "../dto";

export class ICartsHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: Carts,
    description: 'The carts data'
  })
  data: Carts;

  constructor(statusCode: number, message: string, data: Carts) {
    super(statusCode, message);
    this.data = data;
  }
}

export class ICartssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Carts],
    description: 'Array of carts'
  })
  data: Carts[];

  constructor(statusCode: number, message: string, data: Carts[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class ICartsPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Carts],
    description: 'Array of carts'
  })
  data: Carts[];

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

  constructor(statusCode: number, message: string, data: Carts[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
