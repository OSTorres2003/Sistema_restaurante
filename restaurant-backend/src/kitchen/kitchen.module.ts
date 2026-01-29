import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { KitchenService } from './kitchen.service';
import { KitchenController } from './kitchen.controller';
import { KitchenLog } from './kitchen-log.entity';
import { OrderItem } from '../orders/order-item.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      KitchenLog,
      OrderItem,
    ]),
  ],
  controllers: [KitchenController],
  providers: [KitchenService],
})
export class KitchenModule {}
