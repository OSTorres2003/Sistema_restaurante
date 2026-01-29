import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Payment, PaymentMethod } from './payment.entity';
import { Order, OrderStatus } from '../orders/order.entity';
import {
  CashRegister,
  CashStatus,
} from '../cash/cash.entity';
import {
  TableEntity,
  TableStatus,
} from '../table/table.entity';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private readonly paymentRepo: Repository<Payment>,

    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,

    @InjectRepository(CashRegister)
    private readonly cashRepo: Repository<CashRegister>,

    @InjectRepository(TableEntity)
    private readonly tableRepo: Repository<TableEntity>,
  ) {}

  async pay(
    orderId: number,
    method: PaymentMethod,
  ) {
    const order = await this.orderRepo.findOne({
      where: { order_id: orderId },
      relations: ['table'],
    });

    if (
      !order ||
      order.status !== OrderStatus.DELIVERED
    ) {
      throw new BadRequestException(
        'Order not ready for payment',
      );
    }

    const cash = await this.cashRepo.findOne({
      where: { status: CashStatus.OPEN },
    });

    if (!cash) {
      throw new BadRequestException(
        'No open cash register',
      );
    }

    const payment = this.paymentRepo.create({
      order,
      cash,
      method,
      amount: order.total,
    });

    order.status = OrderStatus.PAID;
    order.table.status = TableStatus.AVAILABLE;

    await this.tableRepo.save(order.table);
    await this.orderRepo.save(order);

    return this.paymentRepo.save(payment);
  }
}
