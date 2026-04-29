import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { Assets } from "../models";
import { AssetsResponseDto } from "../dto";

export class IAssetsHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: Assets,
    description: 'The assets data'
  })
  data: Assets;

  constructor(statusCode: number, message: string, data: Assets) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IAssetssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Assets],
    description: 'Array of assets'
  })
  data: Assets[];

  constructor(statusCode: number, message: string, data: Assets[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IAssetsPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [Assets],
    description: 'Array of assets'
  })
  data: Assets[];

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

  constructor(statusCode: number, message: string, data: Assets[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
