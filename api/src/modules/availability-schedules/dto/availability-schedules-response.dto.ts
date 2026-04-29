import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { AvailabilitySchedules } from "../models";

export class AvailabilitySchedulesResponseDto extends IHttpResponse {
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


export class AvailabilitySchedulesPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [AvailabilitySchedules],
    description: 'The availability-schedules data'
  })
  data: AvailabilitySchedules[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: AvailabilitySchedules[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
