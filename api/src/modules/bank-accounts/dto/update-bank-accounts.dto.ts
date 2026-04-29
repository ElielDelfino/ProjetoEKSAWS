import { PartialType } from "@nestjs/swagger";
import { CreateBankAccountsDto } from "./create-bank-accounts.dto";

export class UpdateBankAccountsDto extends PartialType(CreateBankAccountsDto) {}
