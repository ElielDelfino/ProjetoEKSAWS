import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Appointments } from "../models";
import { AppointmentsResponseDto } from "../dto";

export class IAppointmentsHttpResponse extends IHttpResponse {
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

export class IAppointmentssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Appointments],
    description: 'Array of appointments'
  })
  data: Appointments[];

  constructor(statusCode: number, message: string, data: Appointments[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IAppointmentsPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Appointments],
    description: 'Array of appointments'
  })
  data: Appointments[];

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

  constructor(statusCode: number, message: string, data: Appointments[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
