import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Entity('verification_token')
@Index(['token'], { unique: true })
export class VerificationTokenEntity {
  @PrimaryGeneratedColumn('uuid')
  public id: string;

  @Column({ name: 'email' })
  public email: string;

  @Column({ name: 'token', unique: true })
  public token: string;

  @Column({ name: 'expires_at', type: 'timestamp' })
  public expiresAt: Date;

  @Column({ name: 'used_at', type: 'timestamp', nullable: true })
  public usedAt?: Date;
}
