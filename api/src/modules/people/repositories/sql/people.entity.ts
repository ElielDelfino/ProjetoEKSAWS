import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Unique } from "typeorm";

@Entity('peoples')
@Unique(['cpf', 'workspace'])
@Unique(['passport', 'workspace'])
export class PeopleEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: false })
  country: string;
      
    @Column({ length: 11, nullable: true })
  cpf: string;
        
    @Column({ type: 'text', nullable: false })
  name: string;
      
    @Column({ type: 'text', nullable: true })
  gender: string;
      
    @Column({ type: 'text', nullable: true })
  birthday: string;
      
    @Column({ type: 'text', nullable: true })
  maritalStatus: string;
      
    @Column({ type: 'text', nullable: true })
  phoneOneDdi: string;
      
    @Column({ type: 'text', nullable: true })
  phoneOne: string;
      
    @Column({ type: 'text', nullable: true })
  emailOne: string;
      
    @Column({ type: 'text', nullable: true })
  mainAddressZipCode: string;
      
    @Column({ type: 'text', nullable: true })
  mainAddressStreet: string;
      
    @Column({ type: 'text', nullable: true })
  mainAddressNumber: string;
      
    @Column({ type: 'text', nullable: true })
  mainAddressDistrict: string;
      
    @Column({ type: 'text', nullable: true })
  mainAddressComplement: string;
      
    @Column({ type: 'text', nullable: true })
  mainAddressCity: string;
      
    @Column({ type: 'text', nullable: true })
  mainAddressState: string;
      
    @Column({ type: 'text', nullable: true })
  mainAddressLatitude: string;
      
    @Column({ type: 'text', nullable: true })
  mainAddressLongitude: string;
      
    @Column({ type: 'text', nullable: true })
  otherAddressZipCode: string;
      
    @Column({ type: 'text', nullable: true })
  otherAddressStreet: string;
      
    @Column({ type: 'text', nullable: true })
  otherAddressNumber: string;
      
    @Column({ type: 'text', nullable: true })
  otherAddressDistrict: string;
      
    @Column({ type: 'text', nullable: true })
  otherAddressComplement: string;
      
    @Column({ type: 'text', nullable: true })
  otherAddressCity: string;
      
    @Column({ type: 'text', nullable: true })
  otherAddressState: string;
      
    @Column({ type: 'text', nullable: true })
  otherAddressLatitude: string;
      
    @Column({ type: 'text', nullable: true })
  otherAddressLongitude: string;
      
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
  rg: string;
      
    @Column({ type: 'text', nullable: true })
  rgIssueDate: string;
      
    @Column({ type: 'text', nullable: true })
  rgExpiryDate: string;
        
    @Column({ length: 20, nullable: true })
  passport: string;
      
    @Column({ type: 'text', nullable: true })
  passportIssueDate: string;
      
    @Column({ type: 'text', nullable: true })
  passportExpiryDate: string;
          
    @Column({ type: 'text', nullable: true })
  nickname: string;
      
    @Column({ type: 'text', nullable: true })
  personDescription: string;
    
  @Column({ length: 50, nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;

  @Column({ type: 'simple-json', nullable: true })
  cpfFile?: { name: string; url: string }[];
  @Column({ type: 'simple-json', nullable: true })
  rgFile?: { name: string; url: string }[];
  @Column({ type: 'simple-json', nullable: true })
  passportFile?: { name: string; url: string }[];
  @Column({ type: 'simple-json', nullable: true })
  pictureUrl?: { name: string; url: string }[];


  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
