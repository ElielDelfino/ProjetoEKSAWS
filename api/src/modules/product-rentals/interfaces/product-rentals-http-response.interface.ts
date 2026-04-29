import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { ProductRentals } from "../models";
import { ProductRentalsResponseDto } from "../dto";

export class IProductRentalsHttpResponse extends IHttpResponse {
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

export class IProductRentalssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [ProductRentals],
    description: 'Array of product-rentals'
  })
  data: ProductRentals[];

  constructor(statusCode: number, message: string, data: ProductRentals[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IProductRentalsPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [ProductRentals],
    description: 'Array of product-rentals'
  })
  data: ProductRentals[];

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

  constructor(statusCode: number, message: string, data: ProductRentals[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
