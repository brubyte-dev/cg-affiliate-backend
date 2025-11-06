import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import { ModuleEntity } from './module.entity';
import { TenantEntity } from './tenant.entity';

@Entity('tenant_module')
@Unique(['tenant', 'module'])
export class TenantModuleEntity {
  @PrimaryGeneratedColumn('uuid')
  public id: string;

  @ManyToOne(() => TenantEntity, (tenant) => tenant.tenantModules, {
    onDelete: 'CASCADE',
  })
  public tenant: TenantEntity;

  @ManyToOne(() => ModuleEntity, (m) => m.tenantModules, {
    onDelete: 'CASCADE',
  })
  public module: ModuleEntity;

  @Column({ default: true })
  public isEnabled: boolean;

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
