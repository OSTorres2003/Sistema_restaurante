import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { TablesService } from './tables.service';
import { TablesController } from './tables.controller';
import { TableEntity } from './table.entity';
import { Restaurant } from '../restaurant/restaurant.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      TableEntity,
      Restaurant, // 🔑 NECESARIO para inyección
    ]),
  ],
  controllers: [TablesController],
  providers: [TablesService],
})
export class TablesModule {}
