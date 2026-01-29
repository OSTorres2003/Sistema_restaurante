import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Restaurant } from './restaurant.entity';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';

@Injectable()
export class RestaurantService {
  constructor(
    @InjectRepository(Restaurant)
    private readonly restaurantRepo: Repository<Restaurant>,
  ) {}

  // Obtener el único restaurante
  async getRestaurant(): Promise<Restaurant | null> {
    return this.restaurantRepo.findOne({
      where: { restaurant_id: 1 },
    });
  }

  // Crear solo si no existe
  async createIfNotExists(
    dto: CreateRestaurantDto,
  ): Promise<Restaurant> {
    const exists = await this.restaurantRepo.findOne({
      where: { restaurant_id: 1 },
    });

    if (exists) {
      return exists;
    }

    const restaurant = this.restaurantRepo.create(dto);
    return this.restaurantRepo.save(restaurant);
  }

  // Actualizar datos
  async update(dto: UpdateRestaurantDto): Promise<Restaurant> {
    const restaurant = await this.getRestaurant();

    if (!restaurant) {
      throw new NotFoundException(
        'Restaurant not configured yet',
      );
    }

    Object.assign(restaurant, dto);
    return this.restaurantRepo.save(restaurant);
  }
}
