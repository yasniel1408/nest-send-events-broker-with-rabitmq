export class User {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly email: string
  ) {}

  static create(data: {
    id: string;
    name: string;
    email: string;
  }): User {
    return new User(
      data.id,
      data.name,
      data.email
    );
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email
    };
  }
} 