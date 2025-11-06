import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { AffiliateCampaignEntity } from './affiliate-campaign.entity';
import { TenantEntity } from './tenant.entity';
import { UserEntity } from './user.entity';

export enum CommissionType {
  PERCENTAGE = 'PERCENTAGE', // % of sale
  FIXED = 'FIXED', // fixed per sale
  CPA = 'CPA', // cost per acquisition
}

@Entity('campaign')
export class CampaignEntity {
  @PrimaryGeneratedColumn('uuid')
  public id: string;

  @Column({ name: 'name' })
  public name: string;

  @Column({ name: 'description', type: 'text', nullable: true })
  public description: string;

  @Column({
    type: 'enum',
    enum: CommissionType,
    default: CommissionType.PERCENTAGE,
  })
  public commissionType: CommissionType;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  public commissionValue: number;

  @Column({ type: 'timestamptz', nullable: true })
  public startDate?: Date;

  @Column({ type: 'timestamptz', nullable: true })
  public endDate?: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  public couponDiscount: number;

  @Column({ default: true })
  public active: boolean;

  @ManyToOne(() => TenantEntity, { eager: true })
  public brand: TenantEntity;

  @OneToMany(() => AffiliateCampaignEntity, (ac) => ac.campaign)
  public affiliates?: Array<AffiliateCampaignEntity>;

  @ManyToOne(() => UserEntity, (user) => user.campaigns, {
    onDelete: 'CASCADE',
  })
  public user: UserEntity;

  @Column({ type: 'jsonb', nullable: true })
  public metadata?: Record<string, any>;

  @Column({ name: 'resource_url', type: 'text', nullable: true })
  public resourceUrl: string;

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