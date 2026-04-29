import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Unique } from "typeorm";

@Entity('project-moduless')
@Unique(['title', 'workspace'])
@Unique(['identifier', 'workspace'])
export class ProjectModulesEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ length: 100, nullable: false })
  title: string;
      
    @Column({ length: 100, nullable: false })
  identifier: string;
      
    @Column({ type: 'text', nullable: true })
  icon: string;
      
  @Column({ length: 50, nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;


    @Column({ type: 'simple-json', nullable: true })
  projectModulesBusinessRules?: { ruleDescription?: string; projectModulesBusinessRulesSubrules?: any[] }[];
  
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
