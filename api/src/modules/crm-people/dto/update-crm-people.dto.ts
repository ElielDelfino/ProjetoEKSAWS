import { PartialType } from "@nestjs/swagger";
import { CreateCrmPeopleDto } from "./create-crm-people.dto";

export class UpdateCrmPeopleDto extends PartialType(CreateCrmPeopleDto) {}
