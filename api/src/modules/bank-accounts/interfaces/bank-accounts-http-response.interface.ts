import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { BankAccounts } from "../models";
import { BankAccountsResponseDto } from "../dto";

export class IBankAccountsHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: BankAccounts,
    description: 'The bank-accounts data'
  })
  data: BankAccounts;

  constructor(statusCode: number, message: string, data: BankAccounts) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IBankAccountssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [BankAccounts],
    description: 'Array of bank-accounts'
  })
  data: BankAccounts[];

  constructor(statusCode: number, message: string, data: BankAccounts[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IBankAccountsPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [BankAccounts],
    description: 'Array of bank-accounts'
  })
  data: BankAccounts[];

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

  constructor(statusCode: number, message: string, data: BankAccounts[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
