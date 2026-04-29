import { PartialType } from "@nestjs/swagger";
import { CreateJobPositionsDto } from "./create-job-positions.dto";

export class UpdateJobPositionsDto extends PartialType(CreateJobPositionsDto) {}
