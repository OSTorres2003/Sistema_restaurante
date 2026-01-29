import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { InventoryService } from './inventory.service';
import { InventoryController } from './inventory.controller';
import { Inventory } from './inventory.entity';
import { Restaurant } from '../restaurant/restaurant.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Inventory,
      Restaurant,
    ]),
  ],
  controllers: [InventoryController],
  providers: [InventoryService],
})
export class InventoryModule {}
