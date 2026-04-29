import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { AppointmentByAis } from "../models";
import { AppointmentByAisResponseDto } from "../dto";

export class IAppointmentByAisHttpResponse extends IHttpResponse {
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

export class IAppointmentByAissHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [AppointmentByAis],
    description: 'Array of appointment-by-ais'
  })
  data: AppointmentByAis[];

  constructor(statusCode: number, message: string, data: AppointmentByAis[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IAppointmentByAisPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [AppointmentByAis],
    description: 'Array of appointment-by-ais'
  })
  data: AppointmentByAis[];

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

  constructor(statusCode: number, message: string, data: AppointmentByAis[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
