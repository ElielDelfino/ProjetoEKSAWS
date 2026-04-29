import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Carts } from "../models";

export class CartsResponseDto extends IHttpResponse {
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


export class CartsPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [Carts],
    description: 'The carts data'
  })
  data: Carts[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: Carts[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
