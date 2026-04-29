import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('project-stepss')
export class ProjectStepsEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: false })
  stepTitle: string;
      
    @Column({ type: 'text', nullable: true })
  stepDescription: string;
      
    @Column({ type: 'text', nullable: false })
  projectId: string;
        
  @Column({ nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;


    @Column({ type: 'simple-array', nullable: true })
  projectsModules?: string[];
      @Column({ type: 'simple-json', nullable: true })
  projectStepsStatuses?: { stepStatus?: string; stepStatusStartDate?: string; stepStatusEndDate?: string; stepStatusResponsiblePersonId?: string; stepStatusResponsibleCompanyId?: string; stepStatusCommments?: string; projectStepsStatusesFileUrls?: string[] }[];
  
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
