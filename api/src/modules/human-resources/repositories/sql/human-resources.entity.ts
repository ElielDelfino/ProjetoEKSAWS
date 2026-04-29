import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('human-resourcess')
export class HumanResourcesEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: false })
  personId: string;
      
    @Column({ type: 'text', nullable: false })
  jobId: string;
      
    @Column({ type: 'text', nullable: false })
  jobPositionId: string;
      
    @Column({ type: 'text', nullable: false })
  admissionDate: string;
      
    @Column({ type: 'text', nullable: true })
  humanResourceSkillsId: any;
    
  @Column({ nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;



  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
