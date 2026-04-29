import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Finances } from "../models";

export class FinancesResponseDto extends IHttpResponse {
  @ApiProperty({
    type: Finances,
    description: 'The finances data'
  })
  data: Finances;

  constructor(statusCode: number, message: string, data: Finances) {
    super(statusCode, message);
    this.data = data;
  }
}


export class FinancesPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [Finances],
    description: 'The finances data'
  })
  data: Finances[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: Finances[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
