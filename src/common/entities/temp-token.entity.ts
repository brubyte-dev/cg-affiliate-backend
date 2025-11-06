import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { UserEntity } from './user.entity';

@Entity('temp_token')
@Index(['token'], { unique: true })
export class TempTokenEntity {
  @PrimaryGeneratedColumn('uuid')
  public id: string;

  @ManyToOne(() => UserEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  public user: UserEntity;

  @Column({ name: 'token', unique: true })
  public token: string;

  @Column({ name: 'purpose', default: '2fa_verification' })
  public purpose: string;

  @Column({ name: 'expires_at', type: 'timestamp' })
  public expiresAt: Date;

  @Column({ name: 'used_at', type: 'timestamp', nullable: true })
  public usedAt?: Date;
}
