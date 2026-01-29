import { IsInt, IsOptional, Min } from 'class-validator';

export class AddOrderItemDto {
  @IsInt()
  menu_id: number;

  @IsInt()
  @Min(1)
  quantity: number;

  @IsOptional()
  observation?: string;
}
