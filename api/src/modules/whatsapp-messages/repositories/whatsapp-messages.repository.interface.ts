import { CreateWhatsappMessagesDto, UpdateWhatsappMessagesDto } from "../dto";
import { WhatsappMessages } from "../models";

export interface WhatsappMessagesRepository {
  create(whatsappMessagesDto: CreateWhatsappMessagesDto, workspace: string, createdBy: string): Promise<WhatsappMessages>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: WhatsappMessages[], total: number }>;
  findById(id: string, workspace: string | null): Promise<WhatsappMessages | null>;
  update(id: string, whatsappMessagesDto: UpdateWhatsappMessagesDto, workspace: string): Promise<WhatsappMessages | null>;
  delete(id: string, workspace: string): Promise<void>;
}
