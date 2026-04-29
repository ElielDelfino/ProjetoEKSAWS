import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('financial-categoriess')
export class FinancialCategoriesEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: false })
  name: string;
      
    @Column({ type: 'text', nullable: false })
  type: string;
      
    @Column({ type: 'text', nullable: true })
  code: string;
      
    @Column({ type: 'text', nullable: true })
  parentCategoryId: string;
      
    @Column({ type: 'text', nullable: true })
  description: string;
    
  @Column({ nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;



  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
