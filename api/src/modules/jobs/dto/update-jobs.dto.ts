import { PartialType } from "@nestjs/swagger";
import { CreateJobsDto } from "./create-jobs.dto";

export class UpdateJobsDto extends PartialType(CreateJobsDto) {}
