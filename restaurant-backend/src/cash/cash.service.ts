import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import {
  CashRegister,
  CashStatus,
} from './cash.entity';
import { Restaurant } from '../restaurant/restaurant.entity';
import { Payment } from '../payments/payment.entity';
import { User } from '../users/user.entity';

@Injectable()
export class CashService {
  constructor(
    @InjectRepository(CashRegister)
    private readonly cashRepo: Repository<CashRegister>,

    @InjectRepository(Restaurant)
    private readonly restaurantRepo: Repository<Restaurant>,

    @InjectRepository(Payment)
    private readonly paymentRepo: Repository<Payment>,
  ) {}

  // Abrir caja
  async open(openingAmount: number, cashier: User) {
    const exists = await this.cashRepo.findOne({
      where: { status: CashStatus.OPEN },
    });

    if (exists) {
      throw new BadRequestException(
        'Cash register already open',
      );
    }

    const restaurant =
      await this.restaurantRepo.findOne({
        where: { restaurant_id: 1 },
      });

    if (!restaurant) {
      throw new BadRequestException(
        'Restaurant not configured',
      );
    }

    const cash = this.cashRepo.create({
      opening_amount: openingAmount,
      restaurant,
      cashier,
    });

    return this.cashRepo.save(cash);
  }

  // Ver caja abierta
  async current() {
    return this.cashRepo.findOne({
      where: { status: CashStatus.OPEN },
      relations: ['cashier'],
    });
  }

  // Cerrar caja
  async close() {
    const cash = await this.current();

    if (!cash) {
      throw new BadRequestException(
        'No open cash register',
      );
    }

    const result = await this.paymentRepo
      .createQueryBuilder('p')
      .select('SUM(p.amount)', 'total')
      .where('p.cash_id = :id', {
        id: cash.cash_id,
      })
      .getRawOne();

    const totalPayments = Number(result.total || 0);

    cash.closing_amount =
      Number(cash.opening_amount) + totalPayments;
    cash.status = CashStatus.CLOSED;
    cash.closed_at = new Date();

    return this.cashRepo.save(cash);
  }
}
