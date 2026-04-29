import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('product-rentalss')
export class ProductRentalsEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: true })
  customerPersonId: string;
      
    @Column({ type: 'text', nullable: true })
  customerCompanyId: string;
          
    @Column({ type: 'text', nullable: false })
  responsibleId: string;
      
    @Column({ type: 'text', nullable: true })
  observation: string;
      
    @Column({ type: 'int', nullable: false })
  total: number;
      
  @Column({ nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;

  @Column({ type: 'simple-json', nullable: true })
  invoiceUrl?: { name: string; url: string }[];

    @Column({ type: 'simple-json', nullable: true })
  productsWithSerialNumber?: { productWithSerialNumberId: string; productWithSerialNumberPrice: number; productWithSerialNumberDiscount?: number; productWithSerialNumberInterest?: number; productWithSerialNumberOtherAddition?: number; productWithSerialNumberSubtotal: number; productWithSerialNumberPrevisionReturnDate: string; productWithSerialNumberReturnDate: string; productWithSerialNumberPaymentDate: string }[];
      @Column({ type: 'simple-json', nullable: true })
  products?: { productId?: string; inputQuantity: number; price: number; discount: number; interest: number; otherAddition: number; subtotal: number; previsionReturnDate: string; returnDate: string; paymentDate: string }[];
  
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
