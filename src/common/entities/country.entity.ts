import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('country')
export class CountryEntity {
  @PrimaryGeneratedColumn('uuid')
  public id: string;

  @Column({ name: 'name' })
  public name: string;

  @Column({ name: 'code' })
  public code: string; //ISO3 code

  @Column({ name: 'code2' })
  public code2: string; //ISO2 code

  @Column({ name: 'phonecode' })
  public phonecode: string; //ISO phone code

  @Column({ name: 'icon', nullable: true })
  public icon?: string;
}
