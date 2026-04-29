import { PartialType } from "@nestjs/swagger";
import { CreatePayrollsDto } from "./create-payrolls.dto";

export class UpdatePayrollsDto extends PartialType(CreatePayrollsDto) {}
