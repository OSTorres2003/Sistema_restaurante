import { Controller, Get, Query, UseGuards } from '@nestjs/common';

import { ReportsService } from './reports.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { RoleEnum } from '../users/role.enum';

@Controller('reports')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('daily')
  @Roles(RoleEnum.OWNER, RoleEnum.CASHIER)
  daily(@Query('date') date?: string) {
    return this.reportsService.daily(date);
  }

  @Get('monthly')
  @Roles(RoleEnum.OWNER)
  monthly(@Query('month') month: string) {
    return this.reportsService.monthly(month);
  }
}
