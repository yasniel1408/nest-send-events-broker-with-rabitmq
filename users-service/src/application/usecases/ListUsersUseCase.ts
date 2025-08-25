import { User } from '../../domain/entities/User';
import { UserRepository } from '../ports/UserRepository';

export class ListUsersUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(): Promise<User[]> {
    return await this.userRepository.findAll();
  }
} 