import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('taskss')
export class TasksEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: false })
  projectId: string;
      
    @Column({ type: 'text', nullable: false })
  title: string;
      
    @Column({ type: 'text', nullable: true })
  description: string;
        
    @Column({ type: 'int', nullable: false })
  priority: number;
      
    @Column({ type: 'int', nullable: false })
  complexity: number;
      
    @Column({ type: 'text', nullable: false })
  status: string;
      
    @Column({ type: 'text', nullable: true })
  expectedDeliveryDate: string;
      
    @Column({ type: 'text', nullable: true })
  startDate: string;
      
    @Column({ type: 'text', nullable: true })
  developerId: string;
      
    @Column({ type: 'text', nullable: true })
  validatorId: string;
      
    @Column({ type: 'text', nullable: true })
  approverId: string;
          
  @Column({ nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;

  @Column({ type: 'simple-json', nullable: true })
  fileUrl?: { name: string; url: string }[];

    @Column({ type: 'simple-json', nullable: true })
  deliveries?: { dueDate: string; deliveryComment?: string }[];
      @Column({ type: 'simple-json', nullable: true })
  validations?: { validationDate: string; validationComment?: string; fileUrlValidation?: string }[];
      @Column({ type: 'simple-json', nullable: true })
  approvals?: { approvalDate: string; approvalComment?: string; fileUrlApproval?: string }[];
  
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
