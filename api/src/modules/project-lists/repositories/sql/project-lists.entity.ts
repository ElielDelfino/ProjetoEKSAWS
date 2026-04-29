import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Unique } from "typeorm";

@Entity('project-listss')
@Unique(['identifier', 'workspace'])
export class ProjectListsEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: false })
  title: string;
      
    @Column({ length: 100, nullable: false })
  identifier: string;
      
    @Column({ type: 'text', nullable: true })
  userStory: string;
        
  @Column({ length: 50, nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;


    @Column({ type: 'simple-json', nullable: true })
  listElements?: { listElementLabel?: string; listElementProperty?: string; listElementType?: string; listElementDataType?: string; listElementIsHtml?: string; listElementIsLink?: string; listElementIsTimestamp?: string; listElementIsMultiple?: string; listElementIsExpansible?: string; listElementCallToActionLink?: string; listElementCallToActionUsePropertyAsQuery?: string; listElementBusinessRules?: any[] }[];
      @Column({ type: 'simple-json', nullable: true })
  businessRules?: { ruleDescription?: string; businessRulesSubrules?: any[] }[];
  
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
