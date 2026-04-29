import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('appointment-by-aiss')
export class AppointmentByAisEntity {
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


    @Column({ type: 'simple-array', nullable: true })
  involved?: string[];
  
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
