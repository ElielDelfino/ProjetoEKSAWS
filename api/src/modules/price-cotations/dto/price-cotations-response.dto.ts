import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { PriceCotations } from "../models";

export class PriceCotationsResponseDto extends IHttpResponse {
  @ApiProperty({
    type: PriceCotations,
    description: 'The price-cotations data'
  })
  data: PriceCotations;

  constructor(statusCode: number, message: string, data: PriceCotations) {
    super(statusCode, message);
    this.data = data;
  }
}


export class PriceCotationsPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [PriceCotations],
    description: 'The price-cotations data'
  })
  data: PriceCotations[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: PriceCotations[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
