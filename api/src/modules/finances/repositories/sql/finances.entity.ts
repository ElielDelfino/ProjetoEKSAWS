import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('financess')
export class FinancesEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: false })
  financeType: string;
      
    @Column({ type: 'text', nullable: false })
  payableReceivableAccountId: string;
      
    @Column({ type: 'text', nullable: false })
  bankAccountId: string;
      
    @Column({ type: 'text', nullable: false })
  paymentMethod: string;
      
    @Column({ type: 'int', nullable: false })
  principalAmount: number;
      
    @Column({ type: 'int', nullable: true })
  interestAmount: number;
      
    @Column({ type: 'int', nullable: true })
  discountAmount: number;
      
    @Column({ type: 'int', nullable: false })
  financeAmount: number;
      
    @Column({ type: 'text', nullable: false })
  paymentDate: string;
          
    @Column({ type: 'text', nullable: true })
  comment: string;
    
  @Column({ nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;

  @Column({ type: 'simple-json', nullable: true })
  invoiceFile?: { name: string; url: string }[];
  @Column({ type: 'simple-json', nullable: true })
  receiptFile?: { name: string; url: string }[];


  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
