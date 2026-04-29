import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('availability-scheduless')
export class AvailabilitySchedulesEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: false })
  personId: string;
        
  @Column({ nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;


    @Column({ type: 'simple-json', nullable: true })
  availableTimes?: { dayOfWeek: string; startTime: string; endTime: string; duration: number }[];
      @Column({ type: 'simple-json', nullable: true })
  unavailableDates?: { date: string; reason?: string }[];
  
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
