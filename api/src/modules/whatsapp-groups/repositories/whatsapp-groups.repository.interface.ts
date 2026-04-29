import { CreateWhatsappGroupsDto, UpdateWhatsappGroupsDto } from "../dto";
import { WhatsappGroups } from "../models";

export interface WhatsappGroupsRepository {
  create(whatsappGroupsDto: CreateWhatsappGroupsDto, workspace: string, createdBy: string): Promise<WhatsappGroups>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: WhatsappGroups[], total: number }>;
  findById(id: string, workspace: string | null): Promise<WhatsappGroups | null>;
  update(id: string, whatsappGroupsDto: UpdateWhatsappGroupsDto, workspace: string): Promise<WhatsappGroups | null>;
  delete(id: string, workspace: string): Promise<void>;
}
