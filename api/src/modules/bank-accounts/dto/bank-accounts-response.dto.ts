import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { BankAccounts } from "../models";

export class BankAccountsResponseDto extends IHttpResponse {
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


export class BankAccountsPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [BankAccounts],
    description: 'The bank-accounts data'
  })
  data: BankAccounts[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: BankAccounts[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
