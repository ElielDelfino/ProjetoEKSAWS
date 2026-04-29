import { CreatePersonByAisDto, UpdatePersonByAisDto } from "../dto";
import { PersonByAis } from "../models";

export interface PersonByAisRepository {
  create(personByAisDto: CreatePersonByAisDto, workspace: string, createdBy: string): Promise<PersonByAis>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: PersonByAis[], total: number }>;
  findById(id: string, workspace: string | null): Promise<PersonByAis | null>;
  update(id: string, personByAisDto: UpdatePersonByAisDto, workspace: string): Promise<PersonByAis | null>;
  delete(id: string, workspace: string): Promise<void>;
}
