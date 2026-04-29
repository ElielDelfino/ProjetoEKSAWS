import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { ProjectForms } from "../models";
import { ProjectFormsResponseDto } from "../dto";

export class IProjectFormsHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: ProjectForms,
    description: 'The project-forms data'
  })
  data: ProjectForms;

  constructor(statusCode: number, message: string, data: ProjectForms) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IProjectFormssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [ProjectForms],
    description: 'Array of project-forms'
  })
  data: ProjectForms[];

  constructor(statusCode: number, message: string, data: ProjectForms[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IProjectFormsPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [ProjectForms],
    description: 'Array of project-forms'
  })
  data: ProjectForms[];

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

  constructor(statusCode: number, message: string, data: ProjectForms[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
