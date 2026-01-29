import {
  Controller,
  Post,
  Param,
  Body,
  UseGuards,
} from '@nestjs/common';

import { PaymentsService } from './payments.service';
import { CreatePaymentDto } from './dto/create-payment.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { RoleEnum } from '../users/role.enum';

@Controller('payments')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PaymentsController {
  constructor(
    private readonly paymentsService: PaymentsService,
  ) {}

  @Post(':orderId')
  @Roles(RoleEnum.CASHIER)
  pay(
    @Param('orderId') orderId: number,
    @Body() dto: CreatePaymentDto,
  ) {
    return this.paymentsService.pay(
      orderId,
      dto.method,
    );
  }
}
