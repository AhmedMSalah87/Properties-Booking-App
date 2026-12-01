import {
  Column,
  CreateDateColumn,
  Entity,
  Exclusion,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  type Relation,
} from 'typeorm';
import { Unit } from '../../units/entities/unit.entity.js';
import { User } from '../../users/entities/user.entity.js';
import { BookingStatus } from '../../../common/constants/enums/bookingStatus.enum.js';
import { Review } from '../../reviews/entities/review.entity.js';

@Entity()
export class Booking {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Unit, (unit) => unit.bookings)
  unit: Relation<Unit>;

  @ManyToOne(() => User, (user) => user.bookings)
  guest: Relation<User>;

  @OneToOne(() => Review, (review) => review.booking)
  review: Relation<Review>;

  @Column({ type: 'date' })
  checkIn: string;

  @Column({ type: 'date' })
  checkOut: string;

  @Column({ type: 'int' })
  guestsCount: number;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  totalPrice: string;

  @Column({ type: 'char', length: 3 })
  currency: string;

  @Column({ type: 'enum', enum: BookingStatus, default: BookingStatus.PENDING })
  status: BookingStatus;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
