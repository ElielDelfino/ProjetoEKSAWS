import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('assetss')
export class AssetsEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: false })
  assetName: string;
      
    @Column({ type: 'text', nullable: true })
  assetDescription: string;
      
    @Column({ type: 'int', nullable: false })
  assetPurchaseValue: number;
      
    @Column({ type: 'int', nullable: true })
  assetResidualValue: number;
      
    @Column({ type: 'int', nullable: false })
  assetUsefulLife: number;
      
    @Column({ type: 'text', nullable: true })
  personId: string;
      
    @Column({ type: 'text', nullable: false })
  assetDepreciationMethod: string;
      
    @Column({ type: 'text', nullable: false })
  paymentDate: string;
      
    @Column({ type: 'text', nullable: true })
  financeId: string;
    
  @Column({ nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;



  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
