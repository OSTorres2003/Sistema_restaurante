import { IsEnum } from 'class-validator';
import { KitchenStatus } from '../kitchen-log.entity';

export class UpdateItemStatusDto {
  @IsEnum(KitchenStatus)
  status: KitchenStatus;
}
