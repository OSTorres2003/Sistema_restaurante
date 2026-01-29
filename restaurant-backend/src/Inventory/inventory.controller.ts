import {
  Controller,
  Post,
  Get,
  Patch,
  Param,
  Body,
  UseGuards,
} from '@nestjs/common';

import { InventoryService } from './inventory.service';
import { CreateInventoryDto } from './dto/create-inventory.dto';
import { UpdateStockDto } from './dto/update-stock.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { RoleEnum } from '../users/role.enum';

@Controller('inventory')
@UseGuards(JwtAuthGuard, RolesGuard)
export class InventoryController {
  constructor(
    private readonly inventoryService: InventoryService,
  ) {}

  // Crear inventario (WAREHOUSE)
  @Post()
@Roles(RoleEnum.OWNER)
create(@Body() dto: CreateInventoryDto) {
  return this.inventoryService.create(dto);
}

  // Ver inventario
  @Get()
  @Roles(RoleEnum.OWNER, RoleEnum.WAREHOUSE)
  findAll() {
    return this.inventoryService.findAll();
  }

  // Actualizar stock (WAREHOUSE)
  @Patch(':id/stock')
  @Roles(RoleEnum.WAREHOUSE)
  updateStock(
    @Param('id') id: number,
    @Body() dto: UpdateStockDto,
  ) {
    return this.inventoryService.updateStock(id, dto);
  }

  // 🔔 Ver productos con stock bajo
  @Get('alerts/low-stock')
  @Roles(RoleEnum.OWNER, RoleEnum.WAREHOUSE)
  lowStock() {
    return this.inventoryService.getLowStock();
  }
}
