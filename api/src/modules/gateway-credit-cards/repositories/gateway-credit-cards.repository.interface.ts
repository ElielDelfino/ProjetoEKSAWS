import { CreateGatewayCreditCardsDto, UpdateGatewayCreditCardsDto } from "../dto";
import { GatewayCreditCards } from "../models";

export interface GatewayCreditCardsRepository {
  create(gatewayCreditCardsDto: CreateGatewayCreditCardsDto, workspace: string, createdBy: string): Promise<GatewayCreditCards>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: GatewayCreditCards[], total: number }>;
  findById(id: string, workspace: string | null): Promise<GatewayCreditCards | null>;
  update(id: string, gatewayCreditCardsDto: UpdateGatewayCreditCardsDto, workspace: string): Promise<GatewayCreditCards | null>;
  delete(id: string, workspace: string): Promise<void>;
}
