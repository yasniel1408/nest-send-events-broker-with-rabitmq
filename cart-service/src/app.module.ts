import { Module } from '@nestjs/common';
import { UserController } from './infrastructure/adapters/in/UserController';
import { CreateUserUseCase } from './application/usecases/CreateUserUseCase';
import { ListUsersUseCase } from './application/usecases/ListUsersUseCase';
import { TypeOrmUserRepository } from './infrastructure/adapters/out/TypeOrmUserRepository';
import { RabbitMQUserSubscriber } from './infrastructure/adapters/in/RabbitMQUserSubscriber';
import { AppDataSource } from './infrastructure/database/database.config';
import { UserEntity } from './infrastructure/database/entities/UserEntity';

@Module({
  controllers: [UserController],
  providers: [
    {
      provide: 'UserRepository',
      useFactory: async () => {
        if (!AppDataSource.isInitialized) {
          await AppDataSource.initialize();
        }
        const repository = AppDataSource.getRepository(UserEntity);
        return new TypeOrmUserRepository(repository);
      }
    },
    {
      provide: CreateUserUseCase,
      useFactory: (userRepository: any) => {
        return new CreateUserUseCase(userRepository);
      },
      inject: ['UserRepository']
    },
    {
      provide: ListUsersUseCase,
      useFactory: (userRepository: any) => {
        return new ListUsersUseCase(userRepository);
      },
      inject: ['UserRepository']
    },
    {
      provide: 'RabbitMQUserSubscriber',
      useFactory: async (createUserUseCase: CreateUserUseCase) => {
        const subscriber = new RabbitMQUserSubscriber(
          process.env.RABBITMQ_URL || 'amqp://admin:admin@localhost:5672',
          createUserUseCase
        );
        await subscriber.connect();
        return subscriber;
      },
      inject: [CreateUserUseCase]
    }
  ],
})
export class AppModule {} 