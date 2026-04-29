import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { WhatsappGroups } from "../models";
import { WhatsappGroupsResponseDto } from "../dto";

export class IWhatsappGroupsHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: WhatsappGroups,
    description: 'The whatsapp-groups data'
  })
  data: WhatsappGroups;

  constructor(statusCode: number, message: string, data: WhatsappGroups) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IWhatsappGroupssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [WhatsappGroups],
    description: 'Array of whatsapp-groups'
  })
  data: WhatsappGroups[];

  constructor(statusCode: number, message: string, data: WhatsappGroups[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IWhatsappGroupsPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [WhatsappGroups],
    description: 'Array of whatsapp-groups'
  })
  data: WhatsappGroups[];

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

  constructor(statusCode: number, message: string, data: WhatsappGroups[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
