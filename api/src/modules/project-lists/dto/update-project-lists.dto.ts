import { PartialType } from "@nestjs/swagger";
import { CreateProjectListsDto } from "./create-project-lists.dto";

export class UpdateProjectListsDto extends PartialType(CreateProjectListsDto) {}
