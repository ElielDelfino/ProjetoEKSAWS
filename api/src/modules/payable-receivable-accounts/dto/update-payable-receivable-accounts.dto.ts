import { PartialType } from "@nestjs/swagger";
import { CreatePayableReceivableAccountsDto } from "./create-payable-receivable-accounts.dto";

export class UpdatePayableReceivableAccountsDto extends PartialType(CreatePayableReceivableAccountsDto) {}
