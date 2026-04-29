import { PartialType } from "@nestjs/swagger";
import { CreateAvailabilitySchedulesDto } from "./create-availability-schedules.dto";

export class UpdateAvailabilitySchedulesDto extends PartialType(CreateAvailabilitySchedulesDto) {}
