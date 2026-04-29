import { PartialType } from "@nestjs/swagger";
import { CreateWarehouseLocationsDto } from "./create-warehouse-locations.dto";

export class UpdateWarehouseLocationsDto extends PartialType(CreateWarehouseLocationsDto) {}
