import { PartialType } from "@nestjs/swagger";
import { CreateWhatsappMessagesDto } from "./create-whatsapp-messages.dto";

export class UpdateWhatsappMessagesDto extends PartialType(CreateWhatsappMessagesDto) {}
