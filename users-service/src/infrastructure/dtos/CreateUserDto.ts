import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, IsNumber, Min, Max } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    description: 'Nombre completo del usuario',
    example: 'Juan Pérez'
  })
  @IsString()
  name!: string;

  @ApiProperty({
    description: 'Correo electrónico del usuario',
    example: 'juan.perez@example.com'
  })
  @IsEmail()
  email!: string;

  @ApiProperty({
    description: 'Edad del usuario',
    example: 30,
    minimum: 18,
    maximum: 100
  })
  @IsNumber()
  @Min(18)
  @Max(100)
  age!: number;

  @ApiProperty({
    description: 'Cédula de identidad del usuario',
    example: '12345678'
  })
  @IsString()
  ci!: string;
} 