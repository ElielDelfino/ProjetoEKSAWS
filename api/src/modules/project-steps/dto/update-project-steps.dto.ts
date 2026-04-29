import { PartialType } from "@nestjs/swagger";
import { CreateProjectStepsDto } from "./create-project-steps.dto";

export class UpdateProjectStepsDto extends PartialType(CreateProjectStepsDto) {}
