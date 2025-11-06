import {
  Column,
  DeleteDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import { PermissionEntity } from './permission.entity';
import { TenantEntity } from './tenant.entity';
import { UserEntity } from './user.entity';

@Entity('role')
@Unique(['tenant', 'name'])
export class RoleEntity {
  @PrimaryGeneratedColumn('uuid')
  public id: string;

  @Column({ name: 'name' })
  public name: string;

  @Column({ name: 'description', nullable: true })
  public description?: string;

  @OneToOne(() => UserEntity, (user) => user.roles)
  public users: UserEntity;

  @ManyToOne(() => TenantEntity, (tenant) => tenant.roles, {
    onDelete: 'CASCADE',
  })
  public tenant: TenantEntity;

  @Column({ default: false })
  public isGodRole: boolean;

  @OneToMany(() => PermissionEntity, (p) => p.role)
  public rolePermissions: Array<PermissionEntity>;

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
