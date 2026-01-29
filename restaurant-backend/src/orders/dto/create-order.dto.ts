import { IsInt } from 'class-validator';

export class CreateOrderDto {
  @IsInt()
  table_id: number;
}
