import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { User } from './user.entity';
import { Role } from './role.entity';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,

    @InjectRepository(Role)
    private readonly roleRepo: Repository<Role>,
  ) {}

  // 👑 OWNER: crear usuario
  async create(dto: CreateUserDto) {
    // 1️⃣ validar email duplicado
    const exists = await this.userRepo.findOne({
      where: { email: dto.email },
    });

    if (exists) {
      throw new BadRequestException('Email already exists');
    }

    // 2️⃣ validar rol
    const role = await this.roleRepo.findOne({
      where: { name: dto.role },
    });

    if (!role) {
      throw new BadRequestException('Invalid role');
    }

    // 3️⃣ encriptar contraseña
    const hashedPassword = await bcrypt.hash(dto.password, 10);

    // 4️⃣ crear usuario
    const user = this.userRepo.create({
      full_name: dto.full_name,
      email: dto.email,
      password: hashedPassword,
      role,
    });

    return this.userRepo.save(user);
  }

  // 👤 Usuario autenticado
  async getProfile(userId: number) {
    return this.userRepo.findOne({
      where: { user_id: userId },
      relations: ['role'],
      select: {
        user_id: true,
        full_name: true,
        email: true,
        is_active: true,
        created_at: true,
        role: {
          name: true,
        },
      },
    });
  }

  // 👥 Listar usuarios (OWNER)
  async findAll() {
    return this.userRepo.find({
      relations: ['role'],
      select: {
        user_id: true,
        full_name: true,
        email: true,
        is_active: true,
        created_at: true,
        role: {
          name: true,
        },
      },
    });
  }

  // 🔁 Activar / desactivar usuario
  async updateStatus(userId: number, is_active: boolean) {
    const user = await this.userRepo.findOne({
      where: { user_id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    user.is_active = is_active;
    return this.userRepo.save(user);
  }
}
