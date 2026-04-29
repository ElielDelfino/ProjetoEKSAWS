import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Appointments } from "../models";

export class AppointmentsResponseDto extends IHttpResponse {
  @ApiProperty({
    type: Appointments,
    description: 'The appointments data'
  })
  data: Appointments;

  constructor(statusCode: number, message: string, data: Appointments) {
    super(statusCode, message);
    this.data = data;
  }
}


export class AppointmentsPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [Appointments],
    description: 'The appointments data'
  })
  data: Appointments[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: Appointments[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
