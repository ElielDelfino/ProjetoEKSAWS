import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { ProjectSteps } from "../models";

export class ProjectStepsResponseDto extends IHttpResponse {
  @ApiProperty({
    type: ProjectSteps,
    description: 'The project-steps data'
  })
  data: ProjectSteps;

  constructor(statusCode: number, message: string, data: ProjectSteps) {
    super(statusCode, message);
    this.data = data;
  }
}


export class ProjectStepsPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [ProjectSteps],
    description: 'The project-steps data'
  })
  data: ProjectSteps[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: ProjectSteps[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
