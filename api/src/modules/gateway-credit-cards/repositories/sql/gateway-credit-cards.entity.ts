import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('gateway-credit-cardss')
export class GatewayCreditCardsEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: false })
  name: string;
      
    @Column({ type: 'text', nullable: false })
  cardId: string;
      
    @Column({ type: 'text', nullable: false })
  uniqueId: string;
      
    @Column({ type: 'text', nullable: false })
  cardNickname: string;
    
  @Column({ nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;



  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
