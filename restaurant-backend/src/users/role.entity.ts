import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { User } from './user.entity';
import { RoleEnum } from './role.enum';

@Entity('roles')
export class Role {
  @PrimaryGeneratedColumn()
  role_id: number;

  @Column({
    type: 'enum',
    enum: RoleEnum,
    nullable: false,
  })
  name: RoleEnum;

  @OneToMany(() => User, (user) => user.role)
  users: User[];
}
