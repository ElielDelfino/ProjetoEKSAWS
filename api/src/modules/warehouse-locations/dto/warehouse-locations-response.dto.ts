import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { WarehouseLocations } from "../models";

export class WarehouseLocationsResponseDto extends IHttpResponse {
  @ApiProperty({
    type: WarehouseLocations,
    description: 'The warehouse-locations data'
  })
  data: WarehouseLocations;

  constructor(statusCode: number, message: string, data: WarehouseLocations) {
    super(statusCode, message);
    this.data = data;
  }
}


export class WarehouseLocationsPaginatedResponseDto extends IHttpResponse {
  @ApiProperty({
    type: [WarehouseLocations],
    description: 'The warehouse-locations data'
  })
  data: WarehouseLocations[];

  @ApiProperty({ example: 100, description: 'Total number of items' })
  total: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  page: number;

  @ApiProperty({ example: 10, description: 'Number of items per page' })
  limit: number;

  constructor(statusCode: number, message: string, data: WarehouseLocations[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
