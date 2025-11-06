import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { ModuleEntity } from './module.entity';
import { RoleEntity } from './role.entity';

export enum PermissionAction {
  CREATE = 'CREATE',
  READ = 'READ',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
}

@Entity('permission')
export class PermissionEntity {
  @PrimaryGeneratedColumn('uuid')
  public id: string;

  @ManyToOne(() => ModuleEntity, (m) => m.permissions, { onDelete: 'CASCADE' })
  public module: ModuleEntity;

  @ManyToOne(() => RoleEntity, (r) => r.rolePermissions, {
    onDelete: 'CASCADE',
  })
  public role: RoleEntity;

  @Column({ type: 'enum', enum: PermissionAction })
  public action: PermissionAction;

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
