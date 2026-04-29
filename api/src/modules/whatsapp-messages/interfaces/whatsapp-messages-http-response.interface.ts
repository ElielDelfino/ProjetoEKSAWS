import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { WhatsappMessages } from "../models";
import { WhatsappMessagesResponseDto } from "../dto";

export class IWhatsappMessagesHttpResponse extends IHttpResponse {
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

export class IWhatsappMessagessHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [WhatsappMessages],
    description: 'Array of whatsapp-messages'
  })
  data: WhatsappMessages[];

  constructor(statusCode: number, message: string, data: WhatsappMessages[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IWhatsappMessagesPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [WhatsappMessages],
    description: 'Array of whatsapp-messages'
  })
  data: WhatsappMessages[];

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

  constructor(statusCode: number, message: string, data: WhatsappMessages[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
