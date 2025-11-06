import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { UserEntity } from './user.entity';

@Entity('forgot_password_token')
export class ForgotPasswordTokenEntity {
  @PrimaryGeneratedColumn('uuid')
  public readonly id: string;

  @ManyToOne(() => UserEntity)
  @JoinColumn({ name: 'user_id' })
  public readonly user: UserEntity;

  @Column({ name: 'user_id' })
  public readonly userId: string;

  @Column({ unique: true })
  public readonly token: string;

  @Column({ name: 'expires_at', type: 'timestamp' })
  public readonly expiresAt: Date;

  @Column({ name: 'used_at', type: 'timestamp', nullable: true })
  public readonly usedAt: Date | null;

  @CreateDateColumn({ name: 'created_at' })
  public readonly createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  public readonly updatedAt: Date;
}
