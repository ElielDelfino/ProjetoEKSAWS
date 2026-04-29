import { PartialType } from "@nestjs/swagger";
import { CreateHumanResourcesDto } from "./create-human-resources.dto";

export class UpdateHumanResourcesDto extends PartialType(CreateHumanResourcesDto) {}
