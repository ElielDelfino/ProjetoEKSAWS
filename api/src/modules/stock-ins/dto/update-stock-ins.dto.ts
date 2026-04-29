import { PartialType } from "@nestjs/swagger";
import { CreateStockInsDto } from "./create-stock-ins.dto";

export class UpdateStockInsDto extends PartialType(CreateStockInsDto) {}
