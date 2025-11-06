import {
  Column,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import { CampaignEntity } from './campaign.entity';
import { RoleEntity } from './role.entity';
import { TenantEntity } from './tenant.entity';

export enum Status {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  SUSPENDED = 'SUSPENDED',
}

@Entity('user')
@Unique(['email', 'tenant'])
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  public id: string;

  @Column({ name: 'name' })
  public name: string;

  @Column({ name: 'email' })
  public email: string;

  @Column({ name: 'password_hash' })
  public passwordHash: string;

  @Column({ name: 'totp_secret', nullable: true })
  public totpSecret?: string;

  @Column({ name: '2fa_status', type: 'boolean', default: false })
  public twoFaStatus: boolean;

  @Column({ name: 'status', type: 'enum', enum: Status })
  public status: Status;

  @ManyToOne(() => TenantEntity, (tenant) => tenant.users, {
    onDelete: 'CASCADE',
  })
  public tenant: TenantEntity;

  @ManyToMany(() => TenantEntity)
  @JoinTable({
    name: 'user_assigned_tenant',
    joinColumn: { name: 'user_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'tenant_id', referencedColumnName: 'id' },
  })
  public assignedTenants?: Array<TenantEntity>;

  @ManyToOne(() => RoleEntity, (role) => role.users)
  @JoinColumn({ name: 'role_id' })
  public roles: RoleEntity;

  @OneToMany(() => CampaignEntity, (campaign) => campaign.user)
  public campaigns?: Array<CampaignEntity>;

  @Column({ name: 'last_login_at', type: 'timestamp', nullable: true })
  public lastLoginAt?: Date;

  @Column({
    name: 'created_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  public createdAt: Date;

  @Column({
    name: 'updated_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  public updatedAt: Date;

  @DeleteDateColumn({
    name: 'deleted_at',
    type: 'timestamp',
    default: null,
    nullable: true,
  })
  public deletedAt?: Date;
}
