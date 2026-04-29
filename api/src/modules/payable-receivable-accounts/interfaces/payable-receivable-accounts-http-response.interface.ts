import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { PayableReceivableAccounts } from "../models";
import { PayableReceivableAccountsResponseDto } from "../dto";

export class IPayableReceivableAccountsHttpResponse extends IHttpResponse {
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

export class IPayableReceivableAccountssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [PayableReceivableAccounts],
    description: 'Array of payable-receivable-accounts'
  })
  data: PayableReceivableAccounts[];

  constructor(statusCode: number, message: string, data: PayableReceivableAccounts[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IPayableReceivableAccountsPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [PayableReceivableAccounts],
    description: 'Array of payable-receivable-accounts'
  })
  data: PayableReceivableAccounts[];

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

  constructor(statusCode: number, message: string, data: PayableReceivableAccounts[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
