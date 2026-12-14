import type { User } from '../types/user';

export const USERS_REPOSITORY = Symbol('USERS_REPOSITORY');

// ce dont le service a besoin pour lire les utilisateurs
export interface UsersRepository {
  findAll(): Promise<User[]>;
  findById(id: number): Promise<User | null>;
}
