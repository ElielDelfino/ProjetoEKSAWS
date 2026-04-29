import { CreateProductsDto, UpdateProductsDto } from "../dto";
import { Products } from "../models";

export interface ProductsRepository {
  create(productsDto: CreateProductsDto, workspace: string, createdBy: string): Promise<Products>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Products[], total: number }>;
  findById(id: string, workspace: string | null): Promise<Products | null>;
  update(id: string, productsDto: UpdateProductsDto, workspace: string): Promise<Products | null>;
  delete(id: string, workspace: string): Promise<void>;
}
