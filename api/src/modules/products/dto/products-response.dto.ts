import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Products } from "../models";

export class ProductsResponseDto extends IHttpResponse {
  @ApiProperty({
    type: Products,
    description: 'The products data'
  })
  data: Products;

  constructor(statusCode: number, message: string, data: Products) {
    super(statusCode, message);
    this.data = data;
  }
}


export class ProductsPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [Products],
    description: 'The products data'
  })
  data: Products[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: Products[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
