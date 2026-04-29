import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('whatsapp-chat-historiess')
export class WhatsappChatHistoriesEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: false })
  lid: string;
      
    @Column({ type: 'text', nullable: false })
  jid: string;
      
    @Column({ type: 'text', nullable: false })
  role: string;
      
    @Column({ type: 'text', nullable: true })
  content: string;
      
    @Column({ type: 'text', nullable: false })
  rawParts: string;
      
    @Column({ type: 'date', nullable: false })
  timestamp: Date;
    
  @Column({ nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;



  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
