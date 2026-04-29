import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Payrolls } from "../models";

export class PayrollsResponseDto extends IHttpResponse {
  @ApiProperty({
    type: Payrolls,
    description: 'The payrolls data'
  })
  data: Payrolls;

  constructor(statusCode: number, message: string, data: Payrolls) {
    super(statusCode, message);
    this.data = data;
  }
}


export class PayrollsPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [Payrolls],
    description: 'The payrolls data'
  })
  data: Payrolls[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: Payrolls[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
