import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('stock-inss')
export class StockInsEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: false })
  productId: string;
      
    @Column({ type: 'text', nullable: true })
  serialNumber: string;
      
    @Column({ type: 'int', nullable: true })
  inputQuantity: number;
      
    @Column({ type: 'text', nullable: true })
  isPerishable: any;
      
    @Column({ type: 'text', nullable: true })
  expirationDate: string;
      
    @Column({ type: 'text', nullable: false })
  stockInType: string;
      
    @Column({ type: 'int', nullable: true })
  unitCost: number;
      
    @Column({ type: 'text', nullable: true })
  warehouseLocation: string;
      
    @Column({ type: 'text', nullable: false })
  itemStatus: string;
      
    @Column({ type: 'text', nullable: true })
  batchIdentifier: string;
      
    @Column({ type: 'text', nullable: false })
  stockDate: string;
        
    @Column({ type: 'text', nullable: false })
  responsibleId: string;
      
    @Column({ type: 'text', nullable: true })
  observation: string;
    
  @Column({ nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;

  @Column({ type: 'simple-json', nullable: true })
  invoiceUrl?: { name: string; url: string }[];


  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
