import {
  Column,
  DeleteDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  Unique,
  type Relation,
} from 'typeorm';

import { Country } from '../../countries/entities/country.entity.js';
import { Unit } from '../../units/entities/unit.entity.js';

@Entity()
@Unique(['name', 'country'])
export class City {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deletedAt: Date | null;

  @ManyToOne(() => Country, (country) => country.cities)
  country: Relation<Country>;

  @OneToMany(() => Unit, (unit) => unit.city)
  units: Relation<Unit[]>;
}
