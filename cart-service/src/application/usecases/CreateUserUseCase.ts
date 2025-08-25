import { User } from '../../domain/entities/User';
import { UserFactory } from '../../domain/factories/UserFactory';
import { UserRepository } from '../ports/UserRepository';

export class CreateUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(data: {
    name: string;
    email: string;
  }): Promise<User> {
    const user = UserFactory.createUser(data);
    await this.userRepository.save(user);
    return user;
  }

  async executeFromEvent(data: {
    id: string;
    name: string;
    email: string;
  }): Promise<User> {
    const user = UserFactory.createUserFromEvent(data);
    await this.userRepository.save(user);
    return user;
  }
} 