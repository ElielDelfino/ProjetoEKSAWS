import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { StockIns } from "../models";
import { StockInsResponseDto } from "../dto";

export class IStockInsHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: StockIns,
    description: 'The stock-ins data'
  })
  data: StockIns;

  constructor(statusCode: number, message: string, data: StockIns) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IStockInssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [StockIns],
    description: 'Array of stock-ins'
  })
  data: StockIns[];

  constructor(statusCode: number, message: string, data: StockIns[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IStockInsPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [StockIns],
    description: 'Array of stock-ins'
  })
  data: StockIns[];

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

  constructor(statusCode: number, message: string, data: StockIns[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
