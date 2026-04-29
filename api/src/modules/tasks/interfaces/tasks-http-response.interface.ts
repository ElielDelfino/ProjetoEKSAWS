import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Tasks } from "../models";
import { TasksResponseDto } from "../dto";

export class ITasksHttpResponse extends IHttpResponse {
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

export class ITaskssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Tasks],
    description: 'Array of tasks'
  })
  data: Tasks[];

  constructor(statusCode: number, message: string, data: Tasks[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class ITasksPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Tasks],
    description: 'Array of tasks'
  })
  data: Tasks[];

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

  constructor(statusCode: number, message: string, data: Tasks[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
