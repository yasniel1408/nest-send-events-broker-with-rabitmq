export class UserCreatedEvent {
  public readonly eventType = 'user:created';
  public readonly occurredOn: Date;

  constructor(
    public readonly userId: string,
    public readonly name: string,
    public readonly email: string,
    public readonly age: number,
    public readonly ci: string
  ) {
    this.occurredOn = new Date();
  }

  toJSON() {
    return {
      eventType: this.eventType,
      occurredOn: this.occurredOn,
      data: {
        userId: this.userId,
        name: this.name,
        email: this.email,
        age: this.age,
        ci: this.ci
      }
    };
  }
} 