import { CreateProductRentalsDto, UpdateProductRentalsDto } from "../dto";
import { ProductRentals } from "../models";

export interface ProductRentalsRepository {
  create(productRentalsDto: CreateProductRentalsDto, workspace: string, createdBy: string): Promise<ProductRentals>;
  findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: ProductRentals[], total: number }>;
  findById(id: string, workspace: string | null): Promise<ProductRentals | null>;
  update(id: string, productRentalsDto: UpdateProductRentalsDto, workspace: string): Promise<ProductRentals | null>;
  delete(id: string, workspace: string): Promise<void>;
}
