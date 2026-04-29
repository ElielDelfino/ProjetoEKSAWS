import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('payrollss')
export class PayrollsEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: false })
  personId: string;
      
    @Column({ type: 'int', nullable: false })
  salary: number;
      
    @Column({ type: 'int', nullable: false })
  inssDiscount: number;
      
    @Column({ type: 'int', nullable: true })
  irDiscount: number;
      
    @Column({ type: 'int', nullable: true })
  paymentDiscount: number;
      
    @Column({ type: 'text', nullable: false })
  paymentDate: string;
      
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
