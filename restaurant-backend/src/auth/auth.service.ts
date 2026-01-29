import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StringValue } from 'ms';
import { User } from '../users/user.entity';
import { Role } from '../users/role.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,

    @InjectRepository(Role)
    private roleRepo: Repository<Role>,

    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
  const exists = await this.userRepo.findOne({
    where: { email: dto.email },
  });

  if (exists) {
    throw new UnauthorizedException('Email already registered');
  }

  const role = await this.roleRepo.findOne({
    where: { role_id: dto.role_id },
  });

  if (!role) {
    throw new UnauthorizedException('Invalid role');
  }

  const hashedPassword = await bcrypt.hash(dto.password, 10);

  const user = this.userRepo.create({
    full_name: dto.full_name,
    email: dto.email,
    password: hashedPassword,
    role: role, // 👈 ahora TypeScript está feliz
  });

  await this.userRepo.save(user);

  return {
    message: 'User registered successfully',
  };
}


  
async login(dto: LoginDto) {
  const user = await this.userRepo.findOne({
    where: { email: dto.email },
  });

  if (!user) {
    throw new UnauthorizedException('Invalid credentials');
  }

  const valid = await bcrypt.compare(dto.password, user.password);

  if (!valid) {
    throw new UnauthorizedException('Invalid credentials');
  }

  const payload: {
    sub: number;
    email: string;
    role: string;
  } = {
    sub: user.user_id,
    email: user.email,
    role: user.role.name,
  };

  return {
    access_token: this.jwtService.sign(payload, {
      secret: process.env.JWT_SECRET as string,
      expiresIn: (process.env.JWT_EXPIRES as StringValue) || '1d',
    }),
  };
}
}
