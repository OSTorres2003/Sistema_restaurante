import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
} from '@nestjs/common';

import { NotificationsService } from './notifications.service';
import { CreateNotificationDto } from './dto/create-notification.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { RoleEnum } from '../users/role.enum';

@Controller('notifications')
@UseGuards(JwtAuthGuard, RolesGuard)
export class NotificationsController {   // 👈 EXPORT CORRECTO
  constructor(
    private readonly notificationsService: NotificationsService,
  ) {}

  @Post()
  @Roles(RoleEnum.CHEF, RoleEnum.OWNER)
  create(@Body() dto: CreateNotificationDto) {
    return this.notificationsService.create(dto);
  }

  @Get('waiter')
  @Roles(RoleEnum.WAITER, RoleEnum.OWNER)
  findForWaiter() {
    return this.notificationsService.findAllForWaiter();
  }

  @Get('chef')
  @Roles(RoleEnum.CHEF)
  findForChef() {
    return this.notificationsService.findAllForChef();
  }
}
