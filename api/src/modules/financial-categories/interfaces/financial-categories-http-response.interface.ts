import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { FinancialCategories } from "../models";
import { FinancialCategoriesResponseDto } from "../dto";

export class IFinancialCategoriesHttpResponse extends IHttpResponse {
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

export class IFinancialCategoriessHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [FinancialCategories],
    description: 'Array of financial-categories'
  })
  data: FinancialCategories[];

  constructor(statusCode: number, message: string, data: FinancialCategories[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IFinancialCategoriesPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [FinancialCategories],
    description: 'Array of financial-categories'
  })
  data: FinancialCategories[];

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

  constructor(statusCode: number, message: string, data: FinancialCategories[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
