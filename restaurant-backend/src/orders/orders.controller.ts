import {
  Controller,
  Post,
  Get,
  Patch,
  Param,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';

import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { AddOrderItemDto } from './dto/add-order-item.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { RoleEnum } from '../users/role.enum';

@Controller('orders')
@UseGuards(JwtAuthGuard, RolesGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  // MESERA abre pedido
  @Post()
  @Roles(RoleEnum.WAITER)
  create(@Body() dto: CreateOrderDto, @Request() req) {
    return this.ordersService.create(dto, req.user);
  }

  // MESERA agrega items
  @Post(':id/items')
  @Roles(RoleEnum.WAITER)
  addItem(
    @Param('id') id: number,
    @Body() dto: AddOrderItemDto,
  ) {
    return this.ordersService.addItem(id, dto);
  }

  // CHEF / OWNER cambia estado
  @Patch(':id/status')
  @Roles(RoleEnum.CHEF, RoleEnum.OWNER)
  updateStatus(
    @Param('id') id: number,
    @Body() dto: UpdateOrderStatusDto,
  ) {
    return this.ordersService.updateStatus(id, dto.status);
  }

  // Ver pedidos activos
  @Get()
  findAll() {
    return this.ordersService.findAllActive();
  }
}
