import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Unique } from "typeorm";

@Entity('companiess')
@Unique(['cnpj', 'workspace'])
export class CompaniesEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: false })
  country: string;
      
    @Column({ length: 18, nullable: true })
  cnpj: string;
      
    @Column({ type: 'text', nullable: false })
  name: string;
      
    @Column({ type: 'text', nullable: true })
  businessName: string;
      
    @Column({ type: 'text', nullable: true })
  birthday: string;
      
    @Column({ type: 'text', nullable: true })
  legalNature: string;
      
    @Column({ type: 'text', nullable: true })
  stateRegistration: string;
      
    @Column({ type: 'text', nullable: true })
  municipalRegistration: string;
      
    @Column({ type: 'text', nullable: true })
  description: string;
        
    @Column({ type: 'text', nullable: true })
  companyPartnersId: any;
      
    @Column({ type: 'text', nullable: true })
  phoneOneDdi: string;
      
    @Column({ type: 'text', nullable: true })
  phoneOne: string;
      
    @Column({ type: 'text', nullable: false })
  emailOne: string;
      
    @Column({ type: 'text', nullable: true })
  addressOneZipCode: string;
      
    @Column({ type: 'text', nullable: true })
  addressOneStreet: string;
      
    @Column({ type: 'text', nullable: true })
  addressOneDistrict: string;
      
    @Column({ type: 'text', nullable: true })
  addressOneNumber: string;
      
    @Column({ type: 'text', nullable: true })
  addressOneComplement: string;
      
    @Column({ type: 'text', nullable: true })
  addressOneCity: string;
      
    @Column({ type: 'text', nullable: true })
  addressOneState: string;
      
    @Column({ type: 'text', nullable: true })
  addressOneLatitude: string;
      
    @Column({ type: 'text', nullable: true })
  addressOneLongitude: string;
      
    @Column({ type: 'text', nullable: true })
  addressTwoZipCode: string;
      
    @Column({ type: 'text', nullable: true })
  addressTwoStreet: string;
      
    @Column({ type: 'text', nullable: true })
  addressTwoDistrict: string;
      
    @Column({ type: 'text', nullable: true })
  addressTwoNumber: string;
      
    @Column({ type: 'text', nullable: true })
  addressTwoComplement: string;
      
    @Column({ type: 'text', nullable: true })
  addressTwoCity: string;
      
    @Column({ type: 'text', nullable: true })
  addressTwoState: string;
      
    @Column({ type: 'text', nullable: true })
  addressTwoLatitude: string;
      
    @Column({ type: 'text', nullable: true })
  addressTwoLongitude: string;
      
    @Column({ type: 'text', nullable: true })
  phoneTwoDdi: string;
      
    @Column({ type: 'text', nullable: true })
  phoneTwo: string;
      
    @Column({ type: 'text', nullable: true })
  emailTwo: string;
      
    @Column({ type: 'text', nullable: true })
  siteOne: string;
      
    @Column({ type: 'text', nullable: true })
  siteTwo: string;
      
    @Column({ type: 'text', nullable: true })
  linkedin: string;
      
    @Column({ type: 'text', nullable: true })
  instagram: string;
      
    @Column({ type: 'text', nullable: true })
  facebook: string;
      
    @Column({ type: 'text', nullable: true })
  lid: string;
    
  @Column({ length: 50, nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;

  @Column({ type: 'simple-json', nullable: true })
  logo?: { name: string; url: string }[];


  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
