import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('productss')
export class ProductsEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: false })
  name: string;
      
    @Column({ type: 'text', nullable: true })
  ncmSectionId: string;
      
    @Column({ type: 'text', nullable: true })
  ncmPositionId: string;
      
    @Column({ type: 'text', nullable: true })
  ncmSubPositionId: string;
      
    @Column({ type: 'text', nullable: true })
  ncmItemId: string;
      
    @Column({ type: 'text', nullable: true })
  ncmSubItemId: string;
      
    @Column({ type: 'text', nullable: false })
  saleMeasure: string;
        
    @Column({ type: 'text', nullable: true })
  description: string;
      
    @Column({ type: 'text', nullable: false })
  companyId: string;
      
    @Column({ type: 'text', nullable: true })
  productModel: string;
      
    @Column({ type: 'text', nullable: true })
  ean13: string;
      
    @Column({ type: 'text', nullable: true })
  ean14: string;
      
    @Column({ type: 'text', nullable: true })
  productsTags: any;
      
    @Column({ type: 'int', nullable: true })
  centimeterWidth: number;
      
    @Column({ type: 'int', nullable: true })
  centimeterHeight: number;
      
    @Column({ type: 'int', nullable: true })
  centimeterLength: number;
      
    @Column({ type: 'int', nullable: true })
  gramWeight: number;
        
  @Column({ nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;

  @Column({ type: 'simple-json', nullable: true })
  productFileUrls?: { name: string; url: string }[];

    @Column({ type: 'simple-json', nullable: true })
  productsInputs?: { productInputId: string; inputQuantity?: number; inputComment?: string }[];
      @Column({ type: 'simple-json', nullable: true })
  othersProperties?: { otherProperty: string; otherValue: number }[];
  
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
