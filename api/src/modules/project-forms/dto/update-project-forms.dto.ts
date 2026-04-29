import { PartialType } from "@nestjs/swagger";
import { CreateProjectFormsDto } from "./create-project-forms.dto";

export class UpdateProjectFormsDto extends PartialType(CreateProjectFormsDto) {}
