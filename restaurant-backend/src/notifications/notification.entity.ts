import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Restaurant } from '../restaurant/restaurant.entity';

export enum NotificationTarget {
  ALL = 'ALL',
  WAITER = 'WAITER',
  CHEF = 'CHEF',
}

@Entity('notifications')
export class Notification {
  @PrimaryGeneratedColumn()
  notification_id: number;

  @ManyToOne(() => Restaurant)
  @JoinColumn({ name: 'restaurant_id' })
  restaurant: Restaurant;

  @Column('text')
  message: string;

  @Column({
    type: 'enum',
    enum: NotificationTarget,
    default: NotificationTarget.ALL,
  })
  target_role: NotificationTarget;

  @CreateDateColumn()
  created_at: Date;
}
