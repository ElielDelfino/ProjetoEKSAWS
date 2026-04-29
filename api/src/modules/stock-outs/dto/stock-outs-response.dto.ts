import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { StockOuts } from "../models";

export class StockOutsResponseDto extends IHttpResponse {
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


export class StockOutsPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [StockOuts],
    description: 'The stock-outs data'
  })
  data: StockOuts[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: StockOuts[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
