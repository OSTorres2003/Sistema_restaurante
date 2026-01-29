import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';

import { Restaurant } from '../restaurant/restaurant.entity';
import { User } from '../users/user.entity';

export enum CashStatus {
  OPEN = 'OPEN',
  CLOSED = 'CLOSED',
}

@Entity('cash_register')
export class CashRegister {
  @PrimaryGeneratedColumn({ name: 'cash_id' })
  cash_id: number;

  @ManyToOne(() => Restaurant)
  @JoinColumn({ name: 'restaurant_id' })
  restaurant: Restaurant;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'cashier_id' })
  cashier: User;

  @Column('decimal', { precision: 10, scale: 2 })
  opening_amount: number;

  @Column('decimal', {
    precision: 10,
    scale: 2,
    nullable: true,
  })
  closing_amount: number;

  @Column({
    type: 'enum',
    enum: CashStatus,
    default: CashStatus.OPEN,
  })
  status: CashStatus;

  @CreateDateColumn({ name: 'opened_at' })
  opened_at: Date;

  @Column({ name: 'closed_at', nullable: true })
  closed_at: Date;
}
