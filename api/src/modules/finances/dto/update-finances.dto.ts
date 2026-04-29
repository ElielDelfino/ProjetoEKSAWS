import { PartialType } from "@nestjs/swagger";
import { CreateFinancesDto } from "./create-finances.dto";

export class UpdateFinancesDto extends PartialType(CreateFinancesDto) {}
