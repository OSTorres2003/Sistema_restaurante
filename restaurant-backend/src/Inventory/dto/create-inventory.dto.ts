import { IsInt, Min } from 'class-validator';

export class CreateInventoryDto {
  @IsInt()
  menu_id: number;

  @IsInt()
  @Min(0)
  stock: number;

  @IsInt()
  @Min(1)
  min_stock: number;
}
