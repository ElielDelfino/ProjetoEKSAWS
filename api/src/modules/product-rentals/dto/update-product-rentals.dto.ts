import { PartialType } from "@nestjs/swagger";
import { CreateProductRentalsDto } from "./create-product-rentals.dto";

export class UpdateProductRentalsDto extends PartialType(CreateProductRentalsDto) {}
