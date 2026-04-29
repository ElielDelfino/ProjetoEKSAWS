import { PartialType } from "@nestjs/swagger";
import { CreateCrmCompaniesDto } from "./create-crm-companies.dto";

export class UpdateCrmCompaniesDto extends PartialType(CreateCrmCompaniesDto) {}
