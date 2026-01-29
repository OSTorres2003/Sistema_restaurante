import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  UpdateDateColumn,
} from 'typeorm';

import { Restaurant } from '../restaurant/restaurant.entity';
@Entity('inventory')
export class Inventory {
  @PrimaryGeneratedColumn()
  inventory_id: number;

  @ManyToOne(() => Restaurant)
  @JoinColumn({ name: 'restaurant_id' }) // 👈 FK REAL
  restaurant: Restaurant;

  @Column()
  menu_id: number;

  @Column()
  stock: number;

  @Column({ default: 5 })
  min_stock: number;

  @UpdateDateColumn()
  updated_at: Date;
}

