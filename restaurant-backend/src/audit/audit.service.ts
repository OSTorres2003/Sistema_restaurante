import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { AuditLog } from './audit.entity';
import { User } from '../users/user.entity';

@Injectable()
export class AuditService {
  constructor(
    @InjectRepository(AuditLog)
    private readonly auditRepo: Repository<AuditLog>,
  ) {}

  async log(
    user: User,
    action: string,
    entity: string,
    entityId: number,
    oldValue?: any,
    newValue?: any,
  ) {
    const audit = this.auditRepo.create({
      user,
      action,
      entity,
      entity_id: entityId,
      old_value: oldValue ?? null,
      new_value: newValue ?? null,
    });

    return this.auditRepo.save(audit);
  }

  // 🔍 Ver auditoría (OWNER)
  findAll() {
    return this.auditRepo.find({
      relations: ['user'],
      order: { created_at: 'DESC' },
    });
  }
}
