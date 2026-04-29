import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { WhatsappGroups } from "../models";

export class WhatsappGroupsResponseDto extends IHttpResponse {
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


export class WhatsappGroupsPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [WhatsappGroups],
    description: 'The whatsapp-groups data'
  })
  data: WhatsappGroups[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: WhatsappGroups[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
