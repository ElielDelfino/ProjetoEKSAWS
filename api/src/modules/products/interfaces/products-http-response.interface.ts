import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Products } from "../models";
import { ProductsResponseDto } from "../dto";

export class IProductsHttpResponse extends IHttpResponse {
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

export class IProductssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Products],
    description: 'Array of products'
  })
  data: Products[];

  constructor(statusCode: number, message: string, data: Products[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IProductsPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Products],
    description: 'Array of products'
  })
  data: Products[];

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

  constructor(statusCode: number, message: string, data: Products[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
