import { PartialType } from "@nestjs/swagger";
import { CreateStockOutsDto } from "./create-stock-outs.dto";

export class UpdateStockOutsDto extends PartialType(CreateStockOutsDto) {}
