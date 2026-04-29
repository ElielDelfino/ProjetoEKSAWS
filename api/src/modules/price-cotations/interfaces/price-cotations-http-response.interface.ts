import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { PriceCotations } from "../models";
import { PriceCotationsResponseDto } from "../dto";

export class IPriceCotationsHttpResponse extends IHttpResponse {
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

export class IPriceCotationssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [PriceCotations],
    description: 'Array of price-cotations'
  })
  data: PriceCotations[];

  constructor(statusCode: number, message: string, data: PriceCotations[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IPriceCotationsPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [PriceCotations],
    description: 'Array of price-cotations'
  })
  data: PriceCotations[];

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

  constructor(statusCode: number, message: string, data: PriceCotations[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
