import { PartialType } from "@nestjs/swagger";
import { CreateProjectModulesDto } from "./create-project-modules.dto";

export class UpdateProjectModulesDto extends PartialType(CreateProjectModulesDto) {}
