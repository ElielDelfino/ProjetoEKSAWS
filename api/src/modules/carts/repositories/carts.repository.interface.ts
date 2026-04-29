import { CreateCartsDto, UpdateCartsDto } from "../dto";
import { Carts } from "../models";

export interface CartsRepository {
  create(cartsDto: CreateCartsDto, workspace: string, createdBy: string): Promise<Carts>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Carts[], total: number }>;
  findById(id: string, workspace: string | null): Promise<Carts | null>;
  update(id: string, cartsDto: UpdateCartsDto, workspace: string): Promise<Carts | null>;
  delete(id: string, workspace: string): Promise<void>;
}
