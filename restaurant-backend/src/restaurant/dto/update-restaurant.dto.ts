import { IsOptional, IsBoolean } from 'class-validator';

export class UpdateRestaurantDto {
  @IsOptional()
  name?: string;

  @IsOptional()
  address?: string;

  @IsOptional()
  phone?: string;

  @IsOptional()
  @IsBoolean()
  is_active?: boolean;
}
