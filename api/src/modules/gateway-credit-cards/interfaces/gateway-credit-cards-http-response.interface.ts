import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { GatewayCreditCards } from "../models";
import { GatewayCreditCardsResponseDto } from "../dto";

export class IGatewayCreditCardsHttpResponse extends IHttpResponse {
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

export class IGatewayCreditCardssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [GatewayCreditCards],
    description: 'Array of gateway-credit-cards'
  })
  data: GatewayCreditCards[];

  constructor(statusCode: number, message: string, data: GatewayCreditCards[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IGatewayCreditCardsPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [GatewayCreditCards],
    description: 'Array of gateway-credit-cards'
  })
  data: GatewayCreditCards[];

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

  constructor(statusCode: number, message: string, data: GatewayCreditCards[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
