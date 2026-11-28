import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
  UpdateDateColumn,
} from 'typeorm';
import { RefreshToken } from '../../auth/entities/refreshToken.entity.js';
import { Roles } from '../../../common/constants/enums/role.enum.js';
import { Unit } from '../../units/entities/unit.entity.js';
import { Booking } from '../../bookings/entities/bookings.entity.js';
import { IdempotencyKey } from '../../../common/idempotency/entities/idempotencyKey.entity.js';
import { Review } from '../../reviews/entities/review.entity.js';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'varchar', unique: true })
  email: string;

  @Column({ type: 'varchar', select: false })
  password: string;

  @Column({ type: 'varchar', length: 20, unique: true })
  phone: string;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column({ type: 'enum', enum: Roles, default: Roles.GUEST })
  role: Roles;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => RefreshToken, (token) => token.user)
  tokens: Relation<RefreshToken[]>;

  @OneToMany(() => Unit, (unit) => unit.user)
  units: Relation<Unit[]>;

  @OneToMany(() => Booking, (booking) => booking.guest)
  bookings: Relation<Booking[]>;

  @OneToMany(() => IdempotencyKey, (key) => key.user)
  idempotencyKeys: Relation<IdempotencyKey[]>;

  @OneToMany(() => Review, (review) => review.guest)
  reviews: Relation<Review[]>;
}
