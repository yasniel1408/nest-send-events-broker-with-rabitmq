import { User } from '../entities/User';
import { randomUUID } from 'crypto';

export class UserFactory {
  static createUser(data: {
    name: string;
    email: string;
    age: number;
    ci: string;
  }): User {
    // Generar ID único para el usuario en el dominio users
    const id = randomUUID();
    
    return User.create({
      id,
      name: data.name,
      email: data.email,
      age: data.age,
      ci: data.ci
    });
  }
} 