import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { WhatsappChatHistories } from "../models";
import { WhatsappChatHistoriesResponseDto } from "../dto";

export class IWhatsappChatHistoriesHttpResponse extends IHttpResponse {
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

export class IWhatsappChatHistoriessHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [WhatsappChatHistories],
    description: 'Array of whatsapp-chat-histories'
  })
  data: WhatsappChatHistories[];

  constructor(statusCode: number, message: string, data: WhatsappChatHistories[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IWhatsappChatHistoriesPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [WhatsappChatHistories],
    description: 'Array of whatsapp-chat-histories'
  })
  data: WhatsappChatHistories[];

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

  constructor(statusCode: number, message: string, data: WhatsappChatHistories[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
