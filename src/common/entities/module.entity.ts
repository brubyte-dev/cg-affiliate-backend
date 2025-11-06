import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { PermissionEntity } from './permission.entity';
import { TenantModuleEntity } from './tenant-module.entity';

export enum ModuleKey {
  TOTP = 'totp',
  AFFILIATE = 'affiliate',
  SUPPORT = 'support',
  ROLE = 'role',
  USER = 'user',
  CUSTOMER = 'customer',
  CAMPAIGN = 'campaign',
}

@Entity('module')
export class ModuleEntity {
  @PrimaryGeneratedColumn('uuid')
  public id: string;

  @Column({ enum: ModuleKey, unique: true })
  public key: ModuleKey;

  @Column()
  public name: string;

  @Column({ nullable: true })
  public description: string;

  @Column({ default: false })
  public isGlobal: boolean;

  @OneToMany(() => TenantModuleEntity, (tm) => tm.module)
  public tenantModules: Array<TenantModuleEntity>;

  @OneToMany(() => PermissionEntity, (p) => p.module)
  public permissions: Array<PermissionEntity>;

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
}
