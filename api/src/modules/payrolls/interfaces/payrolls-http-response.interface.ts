import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Payrolls } from "../models";
import { PayrollsResponseDto } from "../dto";

export class IPayrollsHttpResponse extends IHttpResponse {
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

export class IPayrollssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Payrolls],
    description: 'Array of payrolls'
  })
  data: Payrolls[];

  constructor(statusCode: number, message: string, data: Payrolls[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IPayrollsPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Payrolls],
    description: 'Array of payrolls'
  })
  data: Payrolls[];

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

  constructor(statusCode: number, message: string, data: Payrolls[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
