import { PartialType } from "@nestjs/swagger";
import { CreatePriceCotationsDto } from "./create-price-cotations.dto";

export class UpdatePriceCotationsDto extends PartialType(CreatePriceCotationsDto) {}
