import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('price-cotationss')
export class PriceCotationsEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: false })
  orderDescription: string;
      
    @Column({ type: 'text', nullable: false })
  suppliers: any;
      
    @Column({ type: 'text', nullable: true })
  supplierId: any;
        
    @Column({ type: 'int', nullable: false })
  orderDate: number;
    
  @Column({ nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;


    @Column({ type: 'simple-json', nullable: true })
  priceCotationsProductCotations?: { productId: string; productQuantity: number; productDiscount?: number }[];
  
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
