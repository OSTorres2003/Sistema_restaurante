import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';

import { Order } from '../orders/order.entity';
import { CashRegister } from '../cash/cash.entity';

export enum PaymentMethod {
  CASH = 'CASH',
  CARD = 'CARD',
}

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn({ name: 'payment_id' })
  payment_id: number;

  @ManyToOne(() => Order)
  @JoinColumn({ name: 'order_id' })
  order: Order;

  @ManyToOne(() => CashRegister)
  @JoinColumn({ name: 'cash_id' })
  cash: CashRegister;

  @Column({
    type: 'enum',
    enum: PaymentMethod,
  })
  method: PaymentMethod;

  @Column('decimal', { precision: 10, scale: 2 })
  amount: number;

  @CreateDateColumn({ name: 'paid_at' })
  paid_at: Date;
}
