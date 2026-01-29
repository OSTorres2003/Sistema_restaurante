import { IsEmail, IsEnum, IsString, MinLength } from 'class-validator';
import { RoleEnum } from '../role.enum';

export class CreateUserDto {
  @IsString()
  full_name: string;

  @IsEmail()
  email: string;

  @MinLength(6)
  password: string;

  @IsEnum(RoleEnum)
  role: RoleEnum;
}
