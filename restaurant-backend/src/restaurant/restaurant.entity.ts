import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';

import { TableEntity } from '../table/table.entity';
import { Inventory } from '../Inventory/inventory.entity';

@Entity('restaurants') // 👈 NOMBRE REAL
export class Restaurant {
  @PrimaryGeneratedColumn({ name: 'restaurant_id' })
  restaurant_id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  address: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ default: true })
  is_active: boolean;

  @CreateDateColumn()
  created_at: Date;

  @OneToMany(() => TableEntity, (table) => table.restaurant)
  tables: TableEntity[];

  @OneToMany(() => Inventory, (inv) => inv.restaurant)
  inventory: Inventory[];
}
