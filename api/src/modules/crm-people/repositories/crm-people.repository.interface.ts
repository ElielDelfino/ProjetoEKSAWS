import { CreateCrmPeopleDto, UpdateCrmPeopleDto } from "../dto";
import { CrmPeople } from "../models";

export interface CrmPeopleRepository {
  create(crmPeopleDto: CreateCrmPeopleDto, workspace: string, createdBy: string): Promise<CrmPeople>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: CrmPeople[], total: number }>;
  findById(id: string, workspace: string | null): Promise<CrmPeople | null>;
  update(id: string, crmPeopleDto: UpdateCrmPeopleDto, workspace: string): Promise<CrmPeople | null>;
  delete(id: string, workspace: string): Promise<void>;
}
