import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { StockOuts } from "../models";
import { StockOutsResponseDto } from "../dto";

export class IStockOutsHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: StockOuts,
    description: 'The stock-outs data'
  })
  data: StockOuts;

  constructor(statusCode: number, message: string, data: StockOuts) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IStockOutssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [StockOuts],
    description: 'Array of stock-outs'
  })
  data: StockOuts[];

  constructor(statusCode: number, message: string, data: StockOuts[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IStockOutsPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [StockOuts],
    description: 'Array of stock-outs'
  })
  data: StockOuts[];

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

  constructor(statusCode: number, message: string, data: StockOuts[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
