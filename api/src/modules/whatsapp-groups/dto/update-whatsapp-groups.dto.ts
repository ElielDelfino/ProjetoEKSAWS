import { PartialType } from "@nestjs/swagger";
import { CreateWhatsappGroupsDto } from "./create-whatsapp-groups.dto";

export class UpdateWhatsappGroupsDto extends PartialType(CreateWhatsappGroupsDto) {}
