import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Inventory } from './inventory.entity';
import { CreateInventoryDto } from './dto/create-inventory.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
import { Restaurant } from '../restaurant/restaurant.entity';

@Injectable()
export class InventoryService {
  constructor(
    @InjectRepository(Inventory)
    private readonly inventoryRepo: Repository<Inventory>,

    @InjectRepository(Restaurant)
    private readonly restaurantRepo: Repository<Restaurant>,
  ) {}

  // OWNER: crear inventario
  async create(dto: CreateInventoryDto) {
    const restaurant = await this.restaurantRepo.findOne({
      where: { restaurant_id: 1 },
    });

    if (!restaurant) {
      throw new BadRequestException('Restaurant not configured');
    }

    const exists = await this.inventoryRepo.findOne({
      where: {
        menu_id: dto.menu_id,
        restaurant: { restaurant_id: 1 },
      },
    });

    if (exists) {
      throw new BadRequestException(
        'Inventory already exists for this menu',
      );
    }

    const inventory = this.inventoryRepo.create({
      restaurant,
      menu_id: dto.menu_id,
      stock: dto.stock,
      min_stock: dto.min_stock,
    });

    return this.inventoryRepo.save(inventory);
  }

  // WAREHOUSE: actualizar stock
  async updateStock(id: number, dto: UpdateStockDto) {
    const inventory = await this.inventoryRepo.findOne({
      where: { inventory_id: id },
      relations: ['restaurant'],
    });

    if (!inventory) {
      throw new NotFoundException('Inventory not found');
    }

    inventory.stock = dto.stock;
    return this.inventoryRepo.save(inventory);
  }

  // Ver inventario
  findAll() {
    return this.inventoryRepo.find({
      where: { restaurant: { restaurant_id: 1 } },
    });
  }

  // 🔔 ALERTA: stock bajo
  async getLowStock() {
    return this.inventoryRepo
      .createQueryBuilder('i')
      .where('i.stock <= i.min_stock')
      .andWhere('i.restaurant_id = :restaurant_id', {
        restaurant_id: 1,
      })
      .getMany();
  }
}
