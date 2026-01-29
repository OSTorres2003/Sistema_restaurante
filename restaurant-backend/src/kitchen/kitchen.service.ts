import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { OrderItem, OrderItemStatus } from '../orders/order-item.entity';
import { KitchenLog, KitchenStatus } from './kitchen-log.entity';
import { User } from '../users/user.entity';

@Injectable()
export class KitchenService {
  constructor(
    @InjectRepository(OrderItem)
    private readonly orderItemRepo: Repository<OrderItem>,

    @InjectRepository(KitchenLog)
    private readonly kitchenLogRepo: Repository<KitchenLog>,
  ) {}

  // Ver items pendientes (CHEF)
  findPendingItems() {
    return this.orderItemRepo.find({
      where: [
        { status: OrderItemStatus.PENDING },
        { status: OrderItemStatus.PREPARING },
      ],
    });
  }

  // Cambiar estado del item
  async updateItemStatus(
    orderItemId: number,
    status: KitchenStatus,
    chef: User,
  ) {
    const item = await this.orderItemRepo.findOne({
      where: { order_item_id: orderItemId },
    });

    if (!item) {
      throw new NotFoundException('Order item not found');
    }

    // Validación simple de flujo
    if (
      item.status === OrderItemStatus.SERVED &&
      status !== KitchenStatus.FINALIZED
    ) {
      throw new BadRequestException('Item already served');
    }

    // Mapear estado cocina → estado item
    switch (status) {
      case KitchenStatus.PREPARING:
        item.status = OrderItemStatus.PREPARING;
        break;
      case KitchenStatus.READY:
        item.status = OrderItemStatus.READY;
        break;
      case KitchenStatus.FINALIZED:
        item.status = OrderItemStatus.SERVED;
        break;
      default:
        item.status = OrderItemStatus.PENDING;
    }

    await this.orderItemRepo.save(item);

    // Registrar log
    const log = this.kitchenLogRepo.create();
    log.order_item = item;
    log.chef = chef;
    log.status = status;

    await this.kitchenLogRepo.save(log);

    return item;
  }
}
