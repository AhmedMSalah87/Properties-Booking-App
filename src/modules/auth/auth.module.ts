import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { Environmentariables } from '../../common/configuration/environment.interface.js';
import { StringValue } from 'ms';
import { UserModule } from '../users/users.module.js';
import { AuthController } from './auth.controller.js';
import { GenerateTokenUseCase } from './useCases/generateToken.useCase.js';
import { LoginUserUseCase } from './useCases/loginUser.useCase.js';
import { RegisterUserUseCase } from './useCases/registerUser.useCase.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RefreshToken } from './entities/refreshToken.entity.js';
import { User } from '../users/entities/user.entity.js';
import { AuthService } from './auth.service.js';
import { RefreshTokenUseCase } from './useCases/refreshToken.useCase.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([RefreshToken]),
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService<Environmentariables>) => ({
        secret: configService.getOrThrow<string>('jwtSecretKey'),
        signOptions: {
          expiresIn:
            configService.getOrThrow<StringValue>('jwtAccessExpiresIn'),
        },
      }),
      global: true,
    }),
    UserModule,
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    GenerateTokenUseCase,
    LoginUserUseCase,
    RegisterUserUseCase,
    RefreshTokenUseCase,
  ],
})
export class AuthModule {}
