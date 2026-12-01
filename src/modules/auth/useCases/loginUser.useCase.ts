import { UserLoginDto } from '../dto/login.dto.js';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import argon from 'argon2';
import { GenerateTokenUseCase } from './generateToken.useCase.js';
import { plainToInstance } from 'class-transformer';
import { AuthResponseDto } from '../dto/authResponse.dto.js';
import { UserService } from '../../users/users.service.js';

@Injectable()
export class LoginUserUseCase {
  constructor(
    private readonly userService: UserService,
    private readonly generateTokenUseCase: GenerateTokenUseCase,
  ) {}

  async execute(data: UserLoginDto) {
    const user = await this.userService.findByEmailWithPassword(data.email);
    if (!user) {
      throw new NotFoundException('User not exist');
    }
    const isPasswordMatched = await argon.verify(user.password, data.password);
    if (!isPasswordMatched) {
      throw new BadRequestException('Input password in invalid');
    }
    const { accessToken, refreshToken } =
      await this.generateTokenUseCase.execute({
        id: user.id,
        role: user.role,
      });

    return plainToInstance(
      AuthResponseDto,
      {
        user,
        accessToken,
        refreshToken,
      },
      { excludeExtraneousValues: true },
    );
  }
}
