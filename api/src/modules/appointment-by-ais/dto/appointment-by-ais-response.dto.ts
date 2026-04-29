import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { AppointmentByAis } from "../models";

export class AppointmentByAisResponseDto extends IHttpResponse {
  @ApiProperty({
    type: AppointmentByAis,
    description: 'The appointment-by-ais data'
  })
  data: AppointmentByAis;

  constructor(statusCode: number, message: string, data: AppointmentByAis) {
    super(statusCode, message);
    this.data = data;
  }
}


export class AppointmentByAisPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [AppointmentByAis],
    description: 'The appointment-by-ais data'
  })
  data: AppointmentByAis[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: AppointmentByAis[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
