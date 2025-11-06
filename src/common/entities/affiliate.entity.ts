import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { AffiliateCampaignEntity } from './affiliate-campaign.entity';
import { CountryEntity } from './country.entity';

export enum AffiliateStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  SUSPENDED = 'SUSPENDED',
}

@Entity('affiliate')
export class AffiliateEntity {
  @PrimaryGeneratedColumn('uuid')
  public id: string;

  @Column({ name: 'name' })
  public name: string;

  @Column({ name: 'email', unique: true })
  public email: string;

  @Column({ name: 'password' })
  public password: string;

  @ManyToOne(() => CountryEntity)
  @JoinColumn({ name: 'country_id' })
  public country: CountryEntity;

  @Column({ name: 'region', nullable: true })
  public region?: string;

  @Column({ type: 'jsonb', nullable: true })
  public socialAccounts?: Record<string, any>;

  @Column({ type: 'jsonb', nullable: true })
  public paymentDetails?: Record<string, any>;

  @Column({ type: 'jsonb', nullable: true })
  public metadata?: Record<string, any>;

  @OneToMany(() => AffiliateCampaignEntity, (ac) => ac.affiliate)
  public joinedCampaigns?: Array<AffiliateCampaignEntity>;

  @Column({
    type: 'enum',
    enum: AffiliateStatus,
    default: AffiliateStatus.ACTIVE,
  })
  public affiliateStatus: AffiliateStatus;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  public createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  public updatedAt: Date;

  @DeleteDateColumn({
    default: null,
    nullable: true,
  })
  public deletedAt: Date;
}
