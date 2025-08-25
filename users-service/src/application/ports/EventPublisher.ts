import { UserCreatedEvent } from '../../domain/events/UserCreatedEvent';

export interface EventPublisher {
  publishUserCreated(event: UserCreatedEvent): Promise<void>;
} 