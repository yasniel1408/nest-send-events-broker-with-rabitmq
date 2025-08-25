import { User } from '../../domain/entities/User';
import { UserFactory } from '../../domain/factories/UserFactory';
import { UserCreatedEvent } from '../../domain/events/UserCreatedEvent';
import { UserRepository } from '../ports/UserRepository';
import { EventPublisher } from '../ports/EventPublisher';

export class CreateUserUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly eventPublisher: EventPublisher
  ) {}

  async execute(data: {
    name: string;
    email: string;
    age: number;
    ci: string;
  }): Promise<User> {
    const user = UserFactory.createUser(data);
    
    await this.userRepository.save(user);
    
    const event = new UserCreatedEvent(
      user.id,
      user.name,
      user.email,
      user.age,
      user.ci
    );
    
    await this.eventPublisher.publishUserCreated(event);
    
    return user;
  }
} 