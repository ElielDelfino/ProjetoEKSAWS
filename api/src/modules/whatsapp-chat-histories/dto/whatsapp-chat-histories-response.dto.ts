import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { WhatsappChatHistories } from "../models";

export class WhatsappChatHistoriesResponseDto extends IHttpResponse {
  @ApiProperty({
    type: WhatsappChatHistories,
    description: 'The whatsapp-chat-histories data'
  })
  data: WhatsappChatHistories;

  constructor(statusCode: number, message: string, data: WhatsappChatHistories) {
    super(statusCode, message);
    this.data = data;
  }
}


export class WhatsappChatHistoriesPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [WhatsappChatHistories],
    description: 'The whatsapp-chat-histories data'
  })
  data: WhatsappChatHistories[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: WhatsappChatHistories[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
