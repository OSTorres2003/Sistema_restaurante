import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { NotificationsService } from './notifications.service';
import { NotificationsController } from './notifications.controller';
import { NotificationsGateway } from './notifications.gateway';
import { Notification } from './notification.entity';
import { Restaurant } from '../restaurant/restaurant.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Notification,
      Restaurant,
    ]),
  ],
  controllers: [NotificationsController],
  providers: [
    NotificationsService,
    NotificationsGateway, // ✅ OBLIGATORIO
  ],
  exports: [NotificationsGateway], // 🔑 recomendado
})
export class NotificationsModule {}
