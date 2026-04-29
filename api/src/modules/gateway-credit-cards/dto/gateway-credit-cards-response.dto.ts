import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { GatewayCreditCards } from "../models";

export class GatewayCreditCardsResponseDto extends IHttpResponse {
  @ApiProperty({
    type: GatewayCreditCards,
    description: 'The gateway-credit-cards data'
  })
  data: GatewayCreditCards;

  constructor(statusCode: number, message: string, data: GatewayCreditCards) {
    super(statusCode, message);
    this.data = data;
  }
}


export class GatewayCreditCardsPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [GatewayCreditCards],
    description: 'The gateway-credit-cards data'
  })
  data: GatewayCreditCards[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: GatewayCreditCards[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
