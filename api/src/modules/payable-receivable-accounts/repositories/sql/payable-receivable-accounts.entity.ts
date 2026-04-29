import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('payable-receivable-accountss')
export class PayableReceivableAccountsEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: false })
  name: string;
      
    @Column({ type: 'text', nullable: false })
  type: string;
      
    @Column({ type: 'text', nullable: false })
  status: string;
      
    @Column({ type: 'text', nullable: false })
  financialCategoryId: string;
      
    @Column({ type: 'text', nullable: false })
  clientSupplierType: string;
      
    @Column({ type: 'text', nullable: true })
  personId: string;
      
    @Column({ type: 'text', nullable: true })
  companyId: string;
      
    @Column({ type: 'int', nullable: false })
  accountAmount: number;
      
    @Column({ type: 'text', nullable: false })
  accountDescription: string;
      
    @Column({ type: 'text', nullable: false })
  dueDate: string;
      
    @Column({ type: 'text', nullable: true })
  isRecurring: any;
      
    @Column({ type: 'text', nullable: true })
  comment: string;
    
  @Column({ nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;



  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
