import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { TableEntity, TableStatus } from './table.entity';
import { CreateTableDto } from './dto/create-table.dto';
import { Restaurant } from '../restaurant/restaurant.entity';

@Injectable()
export class TablesService {
  constructor(
    @InjectRepository(TableEntity)
    private readonly tableRepo: Repository<TableEntity>,

    @InjectRepository(Restaurant)
    private readonly restaurantRepo: Repository<Restaurant>,
  ) {}

  // OWNER: crear mesa
  async create(dto: CreateTableDto) {
    const restaurant = await this.restaurantRepo.findOne({
      where: { restaurant_id: 1 }, // 🔑 restaurante único
    });

    if (!restaurant) {
      throw new BadRequestException('Restaurant not configured');
    }

    const exists = await this.tableRepo.findOne({
      where: {
        table_number: dto.table_number,
         restaurant: { restaurant_id: 1 },
      },
    });

    if (exists) {
      throw new BadRequestException('Table number already exists');
    }

    const table = this.tableRepo.create({
      table_number: dto.table_number,
      capacity: dto.capacity,
      restaurant,
    });

    return this.tableRepo.save(table);
  }

  // Ver mesas
  findAll() {
    return this.tableRepo.find({
      where: {
        restaurant: { restaurant_id: 1 },
      },
      order: { table_number: 'ASC' },
    });
  }

  // WAITER: bloquear mesa
  async block(tableId: number) {
    const table = await this.tableRepo.findOne({
      where: { table_id: tableId },
    });

    if (!table) {
      throw new NotFoundException('Table not found');
    }

    if (table.status !== TableStatus.AVAILABLE) {
      throw new BadRequestException('Table is not available');
    }

    table.status = TableStatus.BLOCKED;
    return this.tableRepo.save(table);
  }

  // WAITER: ocupar mesa
  async occupy(tableId: number) {
    const table = await this.tableRepo.findOne({
      where: { table_id: tableId },
    });

    if (!table) {
      throw new NotFoundException('Table not found');
    }

    if (table.status !== TableStatus.BLOCKED) {
      throw new BadRequestException('Table must be blocked first');
    }

    table.status = TableStatus.OCCUPIED;
    return this.tableRepo.save(table);
  }

  // WAITER / OWNER: liberar mesa
  async release(tableId: number) {
    const table = await this.tableRepo.findOne({
      where: { table_id: tableId },
    });

    if (!table) {
      throw new NotFoundException('Table not found');
    }

    table.status = TableStatus.AVAILABLE;
    return this.tableRepo.save(table);
  }
}
