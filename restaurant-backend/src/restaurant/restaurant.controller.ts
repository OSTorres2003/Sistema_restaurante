import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  UseGuards,
} from '@nestjs/common';

import { RestaurantService } from './restaurant.service';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { RoleEnum } from '../users/role.enum';

@Controller('restaurant')
@UseGuards(JwtAuthGuard, RolesGuard)
export class RestaurantController {
  constructor(
    private readonly restaurantService: RestaurantService,
  ) {}

  // Ver info del restaurante (cualquier usuario autenticado)
  @Get()
  getRestaurant() {
    return this.restaurantService.getRestaurant();
  }

  // Crear restaurante (solo OWNER, una sola vez)
  @Post()
  @Roles(RoleEnum.OWNER)
  create(@Body() dto: CreateRestaurantDto) {
    return this.restaurantService.createIfNotExists(dto);
  }

  // Actualizar datos (solo OWNER)
  @Patch()
  @Roles(RoleEnum.OWNER)
  update(@Body() dto: UpdateRestaurantDto) {
    return this.restaurantService.update(dto);
  }
}
