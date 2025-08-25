import { Controller, Get, Post, Body, ValidationPipe, UsePipes } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { CreateUserUseCase } from '../../../application/usecases/CreateUserUseCase';
import { ListUsersUseCase } from '../../../application/usecases/ListUsersUseCase';
import { UserResponseDto } from '../../dtos/UserResponseDto';

@ApiTags('Users (Cart Service)')
@Controller('users')
export class UserController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly listUsersUseCase: ListUsersUseCase
  ) {}

  @Get()
  @ApiOperation({
    summary: 'Obtener usuarios sincronizados',
    description: 'Retorna una lista de usuarios que han sido sincronizados desde el microservicio users a través de eventos'
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de usuarios sincronizados obtenida exitosamente',
    type: [UserResponseDto]
  })
  async getUsers(): Promise<UserResponseDto[]> {
    const users = await this.listUsersUseCase.execute();
    return users.map(user => user.toJSON());
  }

} 