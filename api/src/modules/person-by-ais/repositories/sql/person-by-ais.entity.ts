import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('person-by-aiss')
export class PersonByAisEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: false })
  name: string;
      
    @Column({ type: 'text', nullable: true })
  email: string;
      
    @Column({ type: 'text', nullable: true })
  phone: string;
      
    @Column({ type: 'text', nullable: true })
  lid: string;
      
    @Column({ type: 'text', nullable: true })
  uniqueId: string;
      
    @Column({ type: 'date', nullable: true })
  birthday: Date;
      
    @Column({ type: 'text', nullable: true })
  gender: string;
      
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
