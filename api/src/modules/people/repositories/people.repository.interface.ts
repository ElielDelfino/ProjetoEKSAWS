import { CreatePeopleDto, UpdatePeopleDto } from "../dto";
import { People } from "../models";

export interface PeopleRepository {
  create(peopleDto: CreatePeopleDto, workspace: string, createdBy: string): Promise<People>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: People[], total: number }>;
  findById(id: string, workspace: string | null): Promise<People | null>;
  update(id: string, peopleDto: UpdatePeopleDto, workspace: string): Promise<People | null>;
  delete(id: string, workspace: string): Promise<void>;
}
