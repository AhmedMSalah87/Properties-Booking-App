import {
  Check,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  type Relation,
} from 'typeorm';
import { City } from '../../cities/entities/city.entity.js';
import { Category } from '../../categories/entities/category.entity.js';
import { User } from '../../users/entities/user.entity.js';
import { StoredFile } from '../../filesUpload/interface/storedFile.interface.js';
import { Booking } from '../../bookings/entities/bookings.entity.js';
import { Review } from '../../reviews/entities/review.entity.js';

@Entity()
export class Unit {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'text' })
  address: string;

  @Column({ type: 'json', nullable: true })
  photos: StoredFile[];

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  @Check(`"costPerDay" > 0`)
  costPerDay: string;

  @Column({ type: 'char', length: 3, default: 'USD' })
  currency: string;

  @Column({ type: 'integer' })
  @Check(`"roomsCount" >= 1`)
  roomsCount: number;

  @Column({ type: 'integer' })
  @Check(`"guestsCount" >= 1`)
  guestsCount: number;

  @Column({ type: 'bool', default: false })
  hasInternetService: boolean;

  @Column({ type: 'bool', default: false })
  hasKitchen: boolean;

  @Column({ type: 'bool', default: false })
  hasPrivateGarage: boolean;

  @Column({ type: 'integer', nullable: true })
  ratingCount: number | null;

  @Column({ type: 'double precision', nullable: true })
  ratingAvg: number | null;

  @Column({ type: 'bool', default: true })
  isActive: boolean;

  @DeleteDateColumn({ type: 'timestamptz', nullable: true })
  deletedAt: Date | null;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;

  @Index()
  @ManyToOne(() => City, (city) => city.units, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  city: Relation<City>;

  @Index()
  @ManyToOne(() => Category, (category) => category.units, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  category: Relation<Category>;

  @Index()
  @ManyToOne(() => User, (user) => user.units, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  user: Relation<User>;

  @OneToMany(() => Booking, (booking) => booking.unit)
  bookings: Relation<Booking[]>;

  @OneToMany(() => Review, (review) => review.unit)
  reviews: Relation<Review[]>;
}
