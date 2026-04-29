import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Unique } from "typeorm";

@Entity('project-formss')
@Unique(['identifier', 'workspace'])
export class ProjectFormsEntity {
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
  projectFormsElements?: { formElementType: string; formElementName?: string; formElementLabel?: string; formElementTitle?: string; formElementDataType?: string; formElementIsRequired?: string; formElementOptions?: any[]; formElementEndpoint?: string; formElementLabelFields?: any[]; formElementParamsToFilters?: any[]; formElementParamType?: string; formElementValueField?: string; formElementRelatedEntity?: string; formElementConditions?: any[] }[];
      @Column({ type: 'simple-json', nullable: true })
  businessRules?: { ruleDescription?: string; businessRulesSubrules?: any[] }[];
  
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
