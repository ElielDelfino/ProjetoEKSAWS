import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('whatsapp-groupss')
export class WhatsappGroupsEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: false })
  name: string;
      
    @Column({ type: 'text', nullable: false })
  members: any;
    
  @Column({ nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;



  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
