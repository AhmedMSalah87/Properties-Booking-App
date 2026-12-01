import {
  Check,
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { Unit } from '../../units/entities/unit.entity.js';
import { Booking } from '../../bookings/entities/bookings.entity.js';
import { User } from '../../users/entities/user.entity.js';

@Entity()
@Check(`"rating" >=1 AND "rating" <=5`)
export class Review {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'int' })
  rating: number;

  @Column({ type: 'varchar', length: 5000 })
  comment: string;

  @ManyToOne(() => Unit, (unit) => unit.reviews)
  unit: Relation<Unit>;

  @OneToOne(() => Booking, (booking) => booking.review)
  booking: Relation<Booking>;

  @ManyToOne(() => User, (user) => user.reviews)
  guest: Relation<User>;

  @CreateDateColumn()
  createdAt: Date;
}
