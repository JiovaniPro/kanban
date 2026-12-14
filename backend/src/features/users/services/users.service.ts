import { Inject, Injectable } from '@nestjs/common';
import { USERS_REPOSITORY } from '../repositories/users.repository';
import type { UsersRepository } from '../repositories/users.repository';

@Injectable()
export class UsersService {
  constructor(
    @Inject(USERS_REPOSITORY) private readonly repository: UsersRepository,
  ) {}

  findAll() {
    return this.repository.findAll();
  }

  async exists(id: number) {
    return (await this.repository.findById(id)) !== null;
  }
}
