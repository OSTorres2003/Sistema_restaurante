import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import {
  Notification,
  NotificationTarget,
} from './notification.entity';
import { Restaurant } from '../restaurant/restaurant.entity';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { NotificationsGateway } from './notifications.gateway';

@Injectable()
export class NotificationsService {
  constructor(
    @InjectRepository(Notification)
    private readonly notificationRepo: Repository<Notification>,

    @InjectRepository(Restaurant)
    private readonly restaurantRepo: Repository<Restaurant>,

    private readonly gateway: NotificationsGateway,
  ) {}

  // CHEF / OWNER
  async create(dto: CreateNotificationDto) {
    const restaurant = await this.restaurantRepo.findOne({
      where: { restaurant_id: 1 },
    });

    if (!restaurant) {
      throw new BadRequestException('Restaurant not configured');
    }

    const notification = this.notificationRepo.create({
      restaurant,
      message: dto.message,
      target_role: dto.target_role ?? NotificationTarget.ALL,
    });

    const saved = await this.notificationRepo.save(notification);

    // 🔔🔥 EMITIR EN TIEMPO REAL
    switch (saved.target_role) {
      case NotificationTarget.WAITER:
        this.gateway.emitToWaiters(saved);
        break;

      case NotificationTarget.CHEF:
        this.gateway.emitToChefs(saved);
        break;

      default:
        this.gateway.emitToAll(saved);
        break;
    }

    return saved;
  }

  // MESERAS
  findAllForWaiter() {
    return this.notificationRepo.find({
      where: [
        { target_role: NotificationTarget.ALL },
        { target_role: NotificationTarget.WAITER },
      ],
      order: { created_at: 'DESC' },
    });
  }

  // CHEF
  findAllForChef() {
    return this.notificationRepo.find({
      where: [
        { target_role: NotificationTarget.ALL },
        { target_role: NotificationTarget.CHEF },
      ],
      order: { created_at: 'DESC' },
    });
  }
}
