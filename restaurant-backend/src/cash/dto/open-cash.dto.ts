import { IsNumber, Min } from 'class-validator';

export class OpenCashDto {
  @IsNumber()
  @Min(0)
  opening_amount: number;
}
