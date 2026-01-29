import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Req,
} from '@nestjs/common';

import { CashService } from './cash.service';
import { OpenCashDto } from './dto/open-cash.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { RoleEnum } from '../users/role.enum';

@Controller('cash')
@UseGuards(JwtAuthGuard, RolesGuard)
export class CashController {
  constructor(
    private readonly cashService: CashService,
  ) {}

  @Post('open')
  @Roles(RoleEnum.CASHIER)
  open(@Body() dto: OpenCashDto, @Req() req) {
    return this.cashService.open(
      dto.opening_amount,
      req.user,
    );
  }

  @Get('current')
  @Roles(RoleEnum.CASHIER)
  current() {
    return this.cashService.current();
  }

  @Post('close')
  @Roles(RoleEnum.CASHIER)
  close() {
    return this.cashService.close();
  }
}
