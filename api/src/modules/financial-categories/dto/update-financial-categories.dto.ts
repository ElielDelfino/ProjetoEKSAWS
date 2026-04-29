import { PartialType } from "@nestjs/swagger";
import { CreateFinancialCategoriesDto } from "./create-financial-categories.dto";

export class UpdateFinancialCategoriesDto extends PartialType(CreateFinancialCategoriesDto) {}
