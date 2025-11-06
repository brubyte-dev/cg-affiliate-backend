import {
  Column,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { RoleEntity } from './role.entity';
import { TenantModuleEntity } from './tenant-module.entity';
import { UserEntity } from './user.entity';

export enum TenantStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  SUSPENDED = 'SUSPENDED',
}

export enum TenantCreationStep {
  STEP_1 = 'STEP_1',
  STEP_2 = 'STEP_2',
  COMPLETED = 'COMPLETED',
}

@Entity('tenant')
export class TenantEntity {
  @PrimaryGeneratedColumn('uuid')
  public id: string;

  @Column({ name: 'name' })
  public name: string;

  @Column({ name: 'description', nullable: true })
  public description?: string;

  @Column({ name: 'status', type: 'enum', enum: TenantStatus })
  public status: TenantStatus;

  @Column({
    name: 'current_step',
    type: 'enum',
    enum: TenantCreationStep,
    nullable: true,
  })
  public currentStep?: TenantCreationStep;

  @ManyToOne(() => TenantEntity, (tenant) => tenant.children, {
    nullable: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'parent_id' })
  public parent: TenantEntity;

  @OneToMany(() => TenantEntity, (tenant) => tenant.parent)
  public children: Array<TenantEntity>;

  @OneToMany(() => UserEntity, (user) => user.tenant)
  public users: Array<UserEntity>;

  @OneToMany(() => RoleEntity, (role) => role.tenant)
  public roles: Array<RoleEntity>;

  @OneToMany(() => TenantModuleEntity, (tm) => tm.tenant)
  public tenantModules: Array<TenantModuleEntity>;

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
