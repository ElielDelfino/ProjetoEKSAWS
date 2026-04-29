import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { AvailabilitySchedules } from "../models";
import { AvailabilitySchedulesResponseDto } from "../dto";

export class IAvailabilitySchedulesHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: AvailabilitySchedules,
    description: 'The availability-schedules data'
  })
  data: AvailabilitySchedules;

  constructor(statusCode: number, message: string, data: AvailabilitySchedules) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IAvailabilitySchedulessHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [AvailabilitySchedules],
    description: 'Array of availability-schedules'
  })
  data: AvailabilitySchedules[];

  constructor(statusCode: number, message: string, data: AvailabilitySchedules[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IAvailabilitySchedulesPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [AvailabilitySchedules],
    description: 'Array of availability-schedules'
  })
  data: AvailabilitySchedules[];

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

  constructor(statusCode: number, message: string, data: AvailabilitySchedules[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
