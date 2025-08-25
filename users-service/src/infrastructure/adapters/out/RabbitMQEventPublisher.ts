import * as amqp from 'amqplib';
import { EventPublisher } from '../../../application/ports/EventPublisher';
import { UserCreatedEvent } from '../../../domain/events/UserCreatedEvent';

export class RabbitMQEventPublisher implements EventPublisher {
  private connection: any = null;
  private channel: any = null;

  constructor(private readonly rabbitmqUrl: string) {}

  async connect(): Promise<void> {
    this.connection = await amqp.connect(this.rabbitmqUrl);
    this.channel = await this.connection.createChannel();
    
    // Crear exchange si no existe
    await this.channel.assertExchange('user-events', 'topic', { durable: true });
  }

  async publishUserCreated(event: UserCreatedEvent): Promise<void> {
    if (!this.channel) {
      throw new Error('RabbitMQ channel not initialized');
    }

    const message = Buffer.from(JSON.stringify(event.toJSON()));
    
    this.channel.publish(
      'user-events',
      'user.created',
      message,
      { persistent: true }
    );
  }

  async close(): Promise<void> {
    if (this.channel) {
      await this.channel.close();
    }
    if (this.connection) {
      await this.connection.close();
    }
  }
} 