import { Injectable } from '@nestjs/common';
import { RegisterUserUseCase } from './useCases/registerUser.useCase.js';
import { LoginUserUseCase } from './useCases/loginUser.useCase.js';
import { CreateUserDto } from './dto/registerUser.dto.js';
import { UserLoginDto } from './dto/login.dto.js';
import { RefreshTokenUseCase } from './useCases/refreshToken.useCase.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly registerUserUseCase: RegisterUserUseCase,
    private readonly loginUserUseCase: LoginUserUseCase,
    private readonly refreshTokenUseCase: RefreshTokenUseCase,
  ) {}

  async register(data: CreateUserDto) {
    return this.registerUserUseCase.execute(data);
  }

  async login(data: UserLoginDto) {
    return this.loginUserUseCase.execute(data);
  }

  async useRefreshToken(token: string) {
    return this.refreshTokenUseCase.execute(token);
  }
}
