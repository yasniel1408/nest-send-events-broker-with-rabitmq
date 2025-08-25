import { Repository } from 'typeorm';
import { User } from '../../../domain/entities/User';
import { UserRepository } from '../../../application/ports/UserRepository';
import { UserEntity } from '../../database/entities/UserEntity';

export class TypeOrmUserRepository implements UserRepository {
  constructor(private readonly repository: Repository<UserEntity>) {}

  async save(user: User): Promise<void> {
    const userEntity = new UserEntity();
    userEntity.id = user.id;
    userEntity.name = user.name;
    userEntity.email = user.email;
    userEntity.age = user.age;
    userEntity.ci = user.ci;
    userEntity.createdAt = user.createdAt;

    await this.repository.save(userEntity);
  }

  async findAll(): Promise<User[]> {
    const userEntities = await this.repository.find();
    return userEntities.map(entity => this.toDomain(entity));
  }

  async findById(id: string): Promise<User | null> {
    const userEntity = await this.repository.findOne({ where: { id } });
    return userEntity ? this.toDomain(userEntity) : null;
  }

  private toDomain(entity: UserEntity): User {
    return User.create({
      id: entity.id,
      name: entity.name,
      email: entity.email,
      age: entity.age,
      ci: entity.ci
    });
  }
} 