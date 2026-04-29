import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { FinancialCategories } from "../models";

export class FinancialCategoriesResponseDto extends IHttpResponse {
  @ApiProperty({
    type: FinancialCategories,
    description: 'The financial-categories data'
  })
  data: FinancialCategories;

  constructor(statusCode: number, message: string, data: FinancialCategories) {
    super(statusCode, message);
    this.data = data;
  }
}


export class FinancialCategoriesPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [FinancialCategories],
    description: 'The financial-categories data'
  })
  data: FinancialCategories[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: FinancialCategories[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
