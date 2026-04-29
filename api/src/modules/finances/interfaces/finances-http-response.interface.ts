import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Finances } from "../models";
import { FinancesResponseDto } from "../dto";

export class IFinancesHttpResponse extends IHttpResponse {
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

export class IFinancessHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Finances],
    description: 'Array of finances'
  })
  data: Finances[];

  constructor(statusCode: number, message: string, data: Finances[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IFinancesPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Finances],
    description: 'Array of finances'
  })
  data: Finances[];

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

  constructor(statusCode: number, message: string, data: Finances[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
