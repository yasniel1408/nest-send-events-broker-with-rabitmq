export class User {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly email: string,
    public readonly age: number,
    public readonly ci: string,
    public readonly createdAt: Date = new Date()
  ) {}

  static create(data: {
    id: string;
    name: string;
    email: string;
    age: number;
    ci: string;
  }): User {
    return new User(
      data.id,
      data.name,
      data.email,
      data.age,
      data.ci
    );
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      age: this.age,
      ci: this.ci,
      createdAt: this.createdAt
    };
  }
} 