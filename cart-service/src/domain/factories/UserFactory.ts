import { User } from '../entities/User';
import { randomUUID } from 'crypto';

export class UserFactory {
  // Este método solo se usa para crear usuarios directamente en cart-service
  static createUser(data: {
    name: string;
    email: string;
  }): User {
    const id = randomUUID();
    
    return User.create({
      id,
      name: data.name,
      email: data.email
    });
  }

  // Este método REUTILIZA el ID que viene del evento de users-service
  // NO genera un nuevo ID, preserva la consistencia entre microservicios
  static createUserFromEvent(data: {
    id: string;
    name: string;
    email: string;
  }): User {
    return User.create({
      id: data.id, // ⚠️ IMPORTANTE: Usar el ID del evento, NO generar uno nuevo
      name: data.name,
      email: data.email
    });
  }
} 