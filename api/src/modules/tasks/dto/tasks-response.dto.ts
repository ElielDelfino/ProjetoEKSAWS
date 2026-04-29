import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Tasks } from "../models";

export class TasksResponseDto extends IHttpResponse {
  @ApiProperty({
    type: Tasks,
    description: 'The tasks data'
  })
  data: Tasks;

  constructor(statusCode: number, message: string, data: Tasks) {
    super(statusCode, message);
    this.data = data;
  }
}


export class TasksPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [Tasks],
    description: 'The tasks data'
  })
  data: Tasks[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: Tasks[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
