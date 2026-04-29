import { ApiProperty } from "@nestjs/swagger";
import { IHttpResponse } from "src/interfaces/http-response.interface";
import { WarehouseLocations } from "../models";
import { WarehouseLocationsResponseDto } from "../dto";

export class IWarehouseLocationsHttpResponse extends IHttpResponse {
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

export class IWarehouseLocationssHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [WarehouseLocations],
    description: 'Array of warehouse-locations'
  })
  data: WarehouseLocations[];

  constructor(statusCode: number, message: string, data: WarehouseLocations[]) {
    super(statusCode, message);
    this.data = data;
  }
}

export class IWarehouseLocationsPaginatedHttpResponse extends IHttpResponse {
  @ApiProperty({
    type: [WarehouseLocations],
    description: 'Array of warehouse-locations'
  })
  data: WarehouseLocations[];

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

  constructor(statusCode: number, message: string, data: WarehouseLocations[], total: number, page: number, limit: number) {
    super(statusCode, message);
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
  }
}
