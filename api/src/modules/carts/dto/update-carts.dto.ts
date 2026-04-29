import { PartialType } from "@nestjs/swagger";
import { CreateCartsDto } from "./create-carts.dto";

export class UpdateCartsDto extends PartialType(CreateCartsDto) {}
