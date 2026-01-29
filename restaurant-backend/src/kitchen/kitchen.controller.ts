import {
  Controller,
  Get,
  Patch,
  Param,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';

import { KitchenService } from './kitchen.service';
import { UpdateItemStatusDto } from './dto/update-item-status.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { RoleEnum } from '../users/role.enum';

@Controller('kitchen')
@UseGuards(JwtAuthGuard, RolesGuard)
export class KitchenController {
  constructor(private readonly kitchenService: KitchenService) {}

  // CHEF: ver items pendientes
  @Get('items')
  @Roles(RoleEnum.CHEF)
  findPending() {
    return this.kitchenService.findPendingItems();
  }

  // CHEF: cambiar estado del item
  @Patch('items/:id/status')
  @Roles(RoleEnum.CHEF)
  updateStatus(
    @Param('id') id: number,
    @Body() dto: UpdateItemStatusDto,
    @Request() req,
  ) {
    return this.kitchenService.updateItemStatus(
      id,
      dto.status,
      req.user,
    );
  }
}
