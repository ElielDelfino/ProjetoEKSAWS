import { PartialType } from "@nestjs/swagger";
import { CreateSkillsDto } from "./create-skills.dto";

export class UpdateSkillsDto extends PartialType(CreateSkillsDto) {}
