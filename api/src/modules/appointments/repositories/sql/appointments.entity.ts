import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('appointmentss')
export class AppointmentsEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: true })
  availabilityScheduleId: string;
      
    @Column({ type: 'text', nullable: true })
  title: string;
      
    @Column({ type: 'text', nullable: true })
  description: string;
      
    @Column({ type: 'text', nullable: true })
  appointmentDate: string;
      
    @Column({ type: 'text', nullable: false })
  appointmentTime: string;
      
  @Column({ nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;


    @Column({ type: 'simple-json', nullable: true })
  involved?: { involvedType: string; involvedPersonId?: string; involvedCompanyId?: string }[];
  
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
