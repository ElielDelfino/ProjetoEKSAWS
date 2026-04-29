import { PartialType } from "@nestjs/swagger";
import { CreateAppointmentByAisDto } from "./create-appointment-by-ais.dto";

export class UpdateAppointmentByAisDto extends PartialType(CreateAppointmentByAisDto) {}
