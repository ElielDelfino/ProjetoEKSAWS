import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('bank-accountss')
export class BankAccountsEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: false })
  accountName: string;
      
    @Column({ type: 'text', nullable: false })
  bankName: string;
      
    @Column({ type: 'text', nullable: false })
  accountType: string;
      
    @Column({ type: 'text', nullable: true })
  agency: string;
      
    @Column({ type: 'text', nullable: true })
  accountNumber: string;
      
    @Column({ type: 'int', nullable: false })
  initialBalance: number;
      
    @Column({ type: 'text', nullable: false })
  initialBalanceDate: string;
      
    @Column({ type: 'text', nullable: true })
  isActive: any;
    
  @Column({ nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;



  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
