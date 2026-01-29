import { IsNotEmpty, IsOptional } from 'class-validator';

export class CreateRestaurantDto {
  @IsNotEmpty()
  name: string;

  @IsOptional()
  address?: string;

  @IsOptional()
  phone?: string;
}
