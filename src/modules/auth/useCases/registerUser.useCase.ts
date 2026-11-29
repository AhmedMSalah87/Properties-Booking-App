import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from '../dto/registerUser.dto.js';
import { UserService } from '../../users/users.service.js';
import { GenerateTokenUseCase } from './generateToken.useCase.js';
import argon from 'argon2';
import { plainToInstance } from 'class-transformer';
import { AuthResponseDto } from '../dto/authResponse.dto.js';
import { Roles } from '../../../common/constants/enums/role.enum.js';

@Injectable()
export class RegisterUserUseCase {
  constructor(
    private readonly userService: UserService,
    private readonly generateTokenUseCase: GenerateTokenUseCase,
  ) {}

  async execute(data: CreateUserDto) {
    const { name, email, phone, password, role } = data;
    const existingUserByEmail = await this.userService.findByEmail(email);

    if (existingUserByEmail) {
      throw new BadRequestException('Email already exists');
    }

    const existingUserByPhone = await this.userService.findByPhone(phone);

    if (existingUserByPhone) {
      throw new BadRequestException('Phone number already exists');
    }

    const hashedPasword = await argon.hash(password);
    const newUser = await this.userService.createUser({
      name,
      email,
      password: hashedPasword,
      phone,
      role: role ?? Roles.GUEST,
    });

    const { accessToken, refreshToken } =
      await this.generateTokenUseCase.execute({
        id: newUser.id,
        role: newUser.role,
      });

    return plainToInstance(AuthResponseDto, {
      user: newUser,
      accessToken,
      refreshToken,
    });
  }
}
