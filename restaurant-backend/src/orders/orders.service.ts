import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Order, OrderStatus } from './order.entity';
import { OrderItem, OrderItemStatus } from './order-item.entity';
import { TableEntity, TableStatus } from '../table/table.entity';
import { Restaurant } from '../restaurant/restaurant.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { AddOrderItemDto } from './dto/add-order-item.dto';
import { User } from '../users/user.entity';
import { Inventory } from '../Inventory/inventory.entity';
import { DataSource } from 'typeorm';


@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private orderRepo: Repository<Order>,

    @InjectRepository(OrderItem)
    private orderItemRepo: Repository<OrderItem>,

    @InjectRepository(TableEntity)
    private tableRepo: Repository<TableEntity>,

    @InjectRepository(Restaurant)
    private restaurantRepo: Repository<Restaurant>,

      @InjectRepository(Inventory)
  private readonly inventoryRepo: Repository<Inventory>,

  private readonly dataSource: DataSource,
  ) {}

  // Abrir pedido (MESERA)
  async create(dto: CreateOrderDto, waiter: User) {
  const restaurant = await this.restaurantRepo.findOne({
   where: { restaurant_id: 1 },
  });

  if (!restaurant) {
    throw new BadRequestException('Restaurant not configured');
  }

  const table = await this.tableRepo.findOne({
    where: { table_id: dto.table_id },
  });

  if (!table || table.status !== TableStatus.OCCUPIED) {
    throw new BadRequestException('Table not occupied');
  }

  const order = this.orderRepo.create({
    status: OrderStatus.OPEN,
    total: 0,
  });

  // 🔑 ASIGNAR RELACIONES DESPUÉS
  order.restaurant = restaurant;
  order.table = table;
  order.waiter = waiter;

  return this.orderRepo.save(order);
}

  // Agregar item al pedido
  async addItem(orderId: number, dto: AddOrderItemDto) {
  const queryRunner = this.dataSource.createQueryRunner();
  await queryRunner.connect();
  await queryRunner.startTransaction();

  try {
    // 1️⃣ Validar pedido
    const order = await queryRunner.manager.findOne(Order, {
      where: { order_id: orderId },
    });

    if (!order || order.status !== OrderStatus.OPEN) {
      throw new BadRequestException('Order not open');
    }

    // 2️⃣ Buscar inventario del menú
    const inventory = await queryRunner.manager.findOne(Inventory, {
      where: {
        menu_id: dto.menu_id,
        restaurant: { restaurant_id: 1 }, // restaurante único
      },
    });

    if (!inventory) {
      throw new BadRequestException('Menu not found in inventory');
    }

    // 3️⃣ Validar stock suficiente
    if (inventory.stock < dto.quantity) {
      throw new BadRequestException(
        `Not enough stock. Available: ${inventory.stock}`,
      );
    }

    // 4️⃣ Descontar stock
    inventory.stock -= dto.quantity;
    await queryRunner.manager.save(inventory);

    // 5️⃣ Crear item del pedido
    const item = queryRunner.manager.create(OrderItem, {
      order,
      menu_id: dto.menu_id,
      quantity: dto.quantity,
      price: 0, // luego se calcula
      observation: dto.observation,
      status: OrderItemStatus.PENDING,
    });

    await queryRunner.manager.save(item);

    // 6️⃣ Confirmar transacción
    await queryRunner.commitTransaction();
    return item;

  } catch (error) {
    // ❌ rollback si algo falla
    await queryRunner.rollbackTransaction();
    throw error;
  } finally {
    await queryRunner.release();
  }
}


  // Cambiar estado del pedido
  async updateStatus(orderId: number, status: OrderStatus) {
    const order = await this.orderRepo.findOne({
      where: { order_id: orderId },
    });

    if (!order) throw new NotFoundException('Order not found');

    order.status = status;
    return this.orderRepo.save(order);
  }

  // Ver pedidos activos
  findAllActive() {
    return this.orderRepo.find({
      where: {
        status: OrderStatus.OPEN,
      },
      relations: ['table', 'waiter'],
    });
  }
  
}
