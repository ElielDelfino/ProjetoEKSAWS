import { PartialType } from "@nestjs/swagger";
import { CreatePersonByAisDto } from "./create-person-by-ais.dto";

export class UpdatePersonByAisDto extends PartialType(CreatePersonByAisDto) {}
