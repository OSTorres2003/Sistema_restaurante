import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PaymentsService } from './payments.service';
import { PaymentsController } from './payments.controller';

import { Payment } from './payment.entity';
import { Order } from '../orders/order.entity';
import { CashRegister } from '../cash/cash.entity';
import { TableEntity } from '../table/table.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Payment,
      Order,
      CashRegister,
      TableEntity,
    ]),
  ],
  controllers: [PaymentsController],
  providers: [PaymentsService],
})
export class PaymentsModule {}
