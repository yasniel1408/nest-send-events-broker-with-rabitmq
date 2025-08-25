import { ApiProperty } from '@nestjs/swagger';

export class UserResponseDto {
  @ApiProperty({
    description: 'ID único del usuario',
    example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'
  })
  id!: string;

  @ApiProperty({
    description: 'Nombre completo del usuario',
    example: 'Juan Pérez'
  })
  name!: string;

  @ApiProperty({
    description: 'Correo electrónico del usuario',
    example: 'juan.perez@example.com'
  })
  email!: string;

  @ApiProperty({
    description: 'Edad del usuario',
    example: 30
  })
  age!: number;

  @ApiProperty({
    description: 'Cédula de identidad del usuario',
    example: '12345678'
  })
  ci!: string;

  @ApiProperty({
    description: 'Fecha de creación del usuario',
    example: '2024-01-01T00:00:00.000Z'
  })
  createdAt!: Date;
} 