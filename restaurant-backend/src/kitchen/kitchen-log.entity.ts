import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';

import { OrderItem } from '../orders/order-item.entity';
import { User } from '../users/user.entity';

export enum KitchenStatus {
  PENDING = 'PENDING',
  PREPARING = 'PREPARING',
  READY = 'READY',
  FINALIZED = 'FINALIZED',
}

@Entity('kitchen_logs')
export class KitchenLog {
  @PrimaryGeneratedColumn()
  kitchen_log_id: number;

  @ManyToOne(() => OrderItem)
  @JoinColumn({ name: 'order_item_id' })
  order_item: OrderItem;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'chef_id' })
  chef: User;

  @Column({
    type: 'enum',
    enum: KitchenStatus,
  })
  status: KitchenStatus;

  @CreateDateColumn()
  updated_at: Date;
}
