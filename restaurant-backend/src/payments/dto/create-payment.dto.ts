import { IsEnum } from 'class-validator';
import { PaymentMethod } from '../payment.entity';

export class CreatePaymentDto {
  @IsEnum(PaymentMethod)
  method: PaymentMethod;
}
