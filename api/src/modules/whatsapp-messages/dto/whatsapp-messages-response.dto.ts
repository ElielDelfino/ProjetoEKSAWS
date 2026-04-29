import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { WhatsappMessages } from "../models";

export class WhatsappMessagesResponseDto extends IHttpResponse {
  @ApiProperty({
    type: WhatsappMessages,
    description: 'The whatsapp-messages data'
  })
  data: WhatsappMessages;

  constructor(statusCode: number, message: string, data: WhatsappMessages) {
    super(statusCode, message);
    this.data = data;
  }
}


export class WhatsappMessagesPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [WhatsappMessages],
    description: 'The whatsapp-messages data'
  })
  data: WhatsappMessages[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: WhatsappMessages[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
