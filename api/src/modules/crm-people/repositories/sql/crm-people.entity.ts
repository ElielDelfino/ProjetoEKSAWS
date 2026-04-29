import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('crm-peoples')
export class CrmPeopleEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: false })
  personId: string;
      
    @Column({ type: 'text', nullable: false })
  status: string;
    
  @Column({ nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;



  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
