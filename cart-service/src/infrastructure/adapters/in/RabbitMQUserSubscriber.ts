import * as amqp from 'amqplib';
import { CreateUserUseCase } from '../../../application/usecases/CreateUserUseCase';

export class RabbitMQUserSubscriber {
  private connection: any = null;
  private channel: any = null;

  constructor(
    private readonly rabbitmqUrl: string,
    private readonly createUserUseCase: CreateUserUseCase
  ) {}

  async connect(): Promise<void> {
    this.connection = await amqp.connect(this.rabbitmqUrl);
    this.channel = await this.connection.createChannel();
    
    // Crear exchange si no existe
    await this.channel.assertExchange('user-events', 'topic', { durable: true });
    
    // Crear cola para este microservicio
    const queue = await this.channel.assertQueue('cart-service-users', { 
      durable: true 
    });
    
    // Bind cola al exchange con el routing key
    await this.channel.bindQueue(queue.queue, 'user-events', 'user.created');
    
    // Configurar consumidor
    await this.channel.consume(queue.queue, async (message) => {
      if (message) {
        try {
          const eventData = JSON.parse(message.content.toString());
          await this.handleUserCreatedEvent(eventData);
          this.channel?.ack(message);
        } catch (error) {
          console.error('Error processing user created event:', error);
          this.channel?.nack(message, false, false);
        }
      }
    });
  }

  private async handleUserCreatedEvent(eventData: any): Promise<void> {
    const { data } = eventData;
    
    // ⚠️ IMPORTANTE: Usar el mismo ID que viene del evento de users-service
    await this.createUserUseCase.executeFromEvent({
      id: data.userId, // Este ID viene del microservicio users, NO generar uno nuevo
      name: data.name,
      email: data.email
    });
    
    console.log(`User replicated in cart service with same ID: ${data.userId}`);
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