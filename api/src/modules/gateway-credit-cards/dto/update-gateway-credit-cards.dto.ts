import { PartialType } from "@nestjs/swagger";
import { CreateGatewayCreditCardsDto } from "./create-gateway-credit-cards.dto";

export class UpdateGatewayCreditCardsDto extends PartialType(CreateGatewayCreditCardsDto) {}
