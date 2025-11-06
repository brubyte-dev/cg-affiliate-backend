import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import { AffiliateEntity } from './affiliate.entity';
import { CampaignEntity } from './campaign.entity';

@Entity('affiliate_campaign')
@Unique(['affiliate', 'campaign'])
export class AffiliateCampaignEntity {
  @PrimaryGeneratedColumn('uuid')
  public id: string;

  @ManyToOne(() => AffiliateEntity, (affiliate) => affiliate.joinedCampaigns, {
    eager: true,
  })
  public affiliate: AffiliateEntity;

  @ManyToOne(() => CampaignEntity, (campaign) => campaign.affiliates, {
    eager: true,
  })
  public campaign: CampaignEntity;

  @Column({ unique: true })
  public couponCode: string;

  @Column({ name: 'opt_out', type: 'boolean', default: false })
  public optOut: boolean;

  @CreateDateColumn()
  public joinedAt: Date;
}
