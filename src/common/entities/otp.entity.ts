import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { UserEntity } from './user.entity';

@Entity('otp')
export class OtpEntity {
  @PrimaryGeneratedColumn('uuid')
  public id: string;

  @ManyToOne(() => UserEntity, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  public user: UserEntity;

  @Column({ name: 'identifier', nullable: false })
  public identifier: string;

  @Column({ name: 'code', nullable: false })
  public code: string;

  @Column({ name: 'token', nullable: true })
  public token: string;

  @Column({ name: 'expires_at', type: 'timestamp' })
  public expiresAt: Date;

  @Column({ name: 'used_at', type: 'timestamp', nullable: true })
  public usedAt?: Date;
}
