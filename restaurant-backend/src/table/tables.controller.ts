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

import { TablesService } from './tables.service';
import { CreateTableDto } from './dto/create-table.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { RoleEnum } from '../users/role.enum';
@Controller('tables')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TablesController {
  constructor(private readonly tablesService: TablesService) {}

  @Post()
  @Roles(RoleEnum.OWNER)
  create(@Body() dto: CreateTableDto) {
    return this.tablesService.create(dto);
  }

  @Get()
  findAll() {
    return this.tablesService.findAll();
  }

  @Patch(':id/block')
  @Roles(RoleEnum.WAITER)
  block(@Param('id') id: number) {
    return this.tablesService.block(id);
  }

  @Patch(':id/occupy')
  @Roles(RoleEnum.WAITER)
  occupy(@Param('id') id: number) {
    return this.tablesService.occupy(id);
  }

  @Patch(':id/release')
  @Roles(RoleEnum.WAITER, RoleEnum.OWNER)
  release(@Param('id') id: number) {
    return this.tablesService.release(id);
  }
}