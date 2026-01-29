import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CashService } from './cash.service';
import { CashController } from './cash.controller';
import { CashRegister } from './cash.entity';
import { Restaurant } from '../restaurant/restaurant.entity';
import { Payment } from '../payments/payment.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CashRegister,
      Restaurant,
      Payment,
    ]),
  ],
  controllers: [CashController],
  providers: [CashService],
})
export class CashModule {}
