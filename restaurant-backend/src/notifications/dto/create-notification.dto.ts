import { IsEnum, IsNotEmpty, IsOptional } from 'class-validator';
import { NotificationTarget } from '../notification.entity';

export class CreateNotificationDto {
  @IsNotEmpty()
  message: string;

  @IsOptional()
  @IsEnum(NotificationTarget)
  target_role?: NotificationTarget;
}
