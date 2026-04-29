import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { PayableReceivableAccounts } from "../models";

export class PayableReceivableAccountsResponseDto extends IHttpResponse {
  @ApiProperty({
    type: PayableReceivableAccounts,
    description: 'The payable-receivable-accounts data'
  })
  data: PayableReceivableAccounts;

  constructor(statusCode: number, message: string, data: PayableReceivableAccounts) {
    super(statusCode, message);
    this.data = data;
  }
}


export class PayableReceivableAccountsPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [PayableReceivableAccounts],
    description: 'The payable-receivable-accounts data'
  })
  data: PayableReceivableAccounts[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: PayableReceivableAccounts[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
