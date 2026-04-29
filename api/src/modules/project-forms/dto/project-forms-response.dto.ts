import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { ProjectForms } from "../models";

export class ProjectFormsResponseDto extends IHttpResponse {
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


export class ProjectFormsPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [ProjectForms],
    description: 'The project-forms data'
  })
  data: ProjectForms[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: ProjectForms[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
