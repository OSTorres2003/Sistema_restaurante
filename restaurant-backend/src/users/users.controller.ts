import {
  Controller,
  Get,
  Patch,
  Param,
  Body,
  UseGuards,
  Request,
  Post,
} from '@nestjs/common';

import { UsersService } from './users.service';
import { UpdateUserStatusDto } from './dto/update-user-status.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { RoleEnum } from './role.enum';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private usersService: UsersService) {}

  // 👤 PERFIL DEL USUARIO LOGUEADO
  @Get('me')
  getProfile(@Request() req) {
    return this.usersService.getProfile(req.user.sub);
  }

  // 👥 LISTAR USUARIOS (SOLO OWNER)
  @Get()
  @Roles(RoleEnum.OWNER)
  findAll() {
    return this.usersService.findAll();
  }

  // 🔁 ACTIVAR / DESACTIVAR (SOLO OWNER)
  @Patch(':id/status')
  @Roles(RoleEnum.OWNER)
  updateStatus(
    @Param('id') id: number,
    @Body() dto: UpdateUserStatusDto,
  ) {
    return this.usersService.updateStatus(id, dto.is_active);
  }
  @Post()
@Roles(RoleEnum.OWNER)
create(@Body() dto: CreateUserDto) {
  return this.usersService.create(dto);
}

}
