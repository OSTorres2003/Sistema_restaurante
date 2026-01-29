import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Payment } from '../payments/payment.entity';
import { Order } from '../orders/order.entity';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(Payment)
    private readonly paymentRepo: Repository<Payment>,

    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
  ) {}

  // 📅 REPORTE DIARIO
  async daily(date?: string) {
    const targetDate = date ?? new Date().toISOString().slice(0, 10);

    const payments = await this.paymentRepo
      .createQueryBuilder('p')
      .where('DATE(p.paid_at) = :date', { date: targetDate })
      .getMany();

    const total = payments.reduce((sum, p) => sum + Number(p.amount), 0);
    const cash = payments
      .filter(p => p.method === 'CASH')
      .reduce((s, p) => s + Number(p.amount), 0);
    const card = payments
      .filter(p => p.method === 'CARD')
      .reduce((s, p) => s + Number(p.amount), 0);

    const ordersCount = await this.orderRepo
      .createQueryBuilder('o')
      .where('DATE(o.created_at) = :date', { date: targetDate })
      .andWhere('o.status = :status', { status: 'PAID' })
      .getCount();

    return {
      date: targetDate,
      total,
      cash,
      card,
      orders: ordersCount,
    };
  }

  // 🗓️ REPORTE MENSUAL
  async monthly(month: string) {
    const [year, m] = month.split('-');

    const payments = await this.paymentRepo
      .createQueryBuilder('p')
      .where('YEAR(p.paid_at) = :year', { year })
      .andWhere('MONTH(p.paid_at) = :month', { month: m })
      .getMany();

    const total = payments.reduce((s, p) => s + Number(p.amount), 0);
    const cash = payments
      .filter(p => p.method === 'CASH')
      .reduce((s, p) => s + Number(p.amount), 0);
    const card = payments
      .filter(p => p.method === 'CARD')
      .reduce((s, p) => s + Number(p.amount), 0);

    return {
      month,
      total,
      cash,
      card,
      payments_count: payments.length,
    };
  }
}
