import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { AffiliateCampaignEntity } from './affiliate-campaign.entity';
import { AffiliateCommissionEntity } from './affiliate-commission.entity';
import { AffiliateEntity } from './affiliate.entity';
import { CampaignEntity } from './campaign.entity';

export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED',
  COMPLETED = 'COMPLETED',
}

@Entity('affiliate_order')
export class AffiliateOrderEntity {
  @PrimaryGeneratedColumn('uuid')
  public id: string;

  @Column({ name: 'order_number', unique: true })
  public orderNumber: string; // Your system's order ID

  @ManyToOne(() => AffiliateEntity)
  @JoinColumn({ name: 'affiliate_id' })
  public affiliate: AffiliateEntity;

  @Column({ name: 'affiliate_id' })
  public affiliateId: string;

  @ManyToOne(() => CampaignEntity)
  @JoinColumn({ name: 'campaign_id' })
  public campaign: CampaignEntity;

  @Column({ name: 'campaign_id' })
  public campaignId: string;

  @ManyToOne(() => AffiliateCampaignEntity)
  @JoinColumn({ name: 'affiliate_campaign_id' })
  public affiliateCampaign: AffiliateCampaignEntity;

  @Column({ name: 'affiliate_campaign_id' })
  public affiliateCampaignId: string;

  @Column({ name: 'customer_email', nullable: true })
  public customerEmail?: string;

  @Column({ name: 'customer_name', nullable: true })
  public customerName?: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  public orderAmount: number; // Total order value

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  public commissionAmount: number; // Calculated commission

  @Column({
    type: 'enum',
    enum: OrderStatus,
    default: OrderStatus.PENDING,
  })
  public status: OrderStatus;

  @OneToOne(() => AffiliateCommissionEntity, (commission) => commission.order, {
    nullable: true,
  })
  public commission?: AffiliateCommissionEntity;

  @Column({ name: 'order_date', type: 'timestamptz' })
  public orderDate: Date;

  @Column({ name: 'confirmed_at', type: 'timestamptz', nullable: true })
  public confirmedAt?: Date;

  @Column({ type: 'jsonb', nullable: true })
  public metadata?: Record<string, any>; // Additional order details, products, etc.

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
    name: 'deleted_at',
    nullable: true,
  })
  public deletedAt?: Date;
}
