import { CreateWhatsappChatHistoriesDto, UpdateWhatsappChatHistoriesDto } from "../dto";
import { WhatsappChatHistories } from "../models";

export interface WhatsappChatHistoriesRepository {
  create(whatsappChatHistoriesDto: CreateWhatsappChatHistoriesDto, workspace: string, createdBy: string): Promise<WhatsappChatHistories>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: WhatsappChatHistories[], total: number }>;
  findById(id: string, workspace: string | null): Promise<WhatsappChatHistories | null>;
  update(id: string, whatsappChatHistoriesDto: UpdateWhatsappChatHistoriesDto, workspace: string): Promise<WhatsappChatHistories | null>;
  delete(id: string, workspace: string): Promise<void>;
}
