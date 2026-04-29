import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { ProductRentals } from "../models";

export class ProductRentalsResponseDto extends IHttpResponse {
  @ApiProperty({
    type: ProductRentals,
    description: 'The product-rentals data'
  })
  data: ProductRentals;

  constructor(statusCode: number, message: string, data: ProductRentals) {
    super(statusCode, message);
    this.data = data;
  }
}


export class ProductRentalsPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [ProductRentals],
    description: 'The product-rentals data'
  })
  data: ProductRentals[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: ProductRentals[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
