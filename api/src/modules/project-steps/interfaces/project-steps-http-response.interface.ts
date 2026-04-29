import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { ProjectSteps } from "../models";
import { ProjectStepsResponseDto } from "../dto";

export class IProjectStepsHttpResponse extends IHttpResponse {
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

export class IProjectStepssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [ProjectSteps],
    description: 'Array of project-steps'
  })
  data: ProjectSteps[];

  constructor(statusCode: number, message: string, data: ProjectSteps[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IProjectStepsPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [ProjectSteps],
    description: 'Array of project-steps'
  })
  data: ProjectSteps[];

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

  constructor(statusCode: number, message: string, data: ProjectSteps[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
