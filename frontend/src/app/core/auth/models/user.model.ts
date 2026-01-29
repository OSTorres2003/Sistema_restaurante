import { RoleEnum } from './role.enum';

export interface User {
  user_id: number;
  full_name: string;
  email: string;
  role: RoleEnum;
}
