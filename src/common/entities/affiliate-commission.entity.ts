import { CampaignEntity, CommissionType } from './campaign.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { AffiliateEntity } from './affiliate.entity';
import { AffiliateOrderEntity } from './affiliate-order.entity';

export enum CommissionStatus {
  PENDING = 'PENDING', // Order confirmed, commission calculated
  APPROVED = 'APPROVED', // Commission approved for payment
  PAID = 'PAID', // Commission paid to affiliate
  CANCELLED = 'CANCELLED', // Order cancelled/refunded
}

@Entity('affiliate_commission')
export class AffiliateCommissionEntity {
  @PrimaryGeneratedColumn('uuid')
  public id: string;

  @OneToOne(() => AffiliateOrderEntity)
  @JoinColumn({ name: 'order_id' })
  public order: AffiliateOrderEntity;

  @Column({ name: 'order_id' })
  public orderId: string;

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

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  public commissionAmount: number;

  @Column({ name: 'commission_type', type: 'enum', enum: CommissionType })
  public commissionType: CommissionType; // PERCENTAGE, FIXED, CPA

  @Column({
    type: 'enum',
    enum: CommissionStatus,
    default: CommissionStatus.PENDING,
  })
  public status: CommissionStatus;

  @Column({ name: 'approved_at', type: 'timestamptz', nullable: true })
  public approvedAt?: Date;

  @Column({ name: 'paid_at', type: 'timestamptz', nullable: true })
  public paidAt?: Date;

  @Column({ name: 'payment_reference', nullable: true })
  public paymentReference?: string; // Transaction ID, invoice number, etc.

  @Column({ type: 'text', nullable: true })
  public notes?: string;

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
}
