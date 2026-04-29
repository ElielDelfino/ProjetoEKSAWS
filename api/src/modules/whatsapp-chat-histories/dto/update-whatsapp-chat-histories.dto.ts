import { PartialType } from "@nestjs/swagger";
import { CreateWhatsappChatHistoriesDto } from "./create-whatsapp-chat-histories.dto";

export class UpdateWhatsappChatHistoriesDto extends PartialType(CreateWhatsappChatHistoriesDto) {}
