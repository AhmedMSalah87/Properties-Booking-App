import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from '../types/jwtPayload.type.js';
import { ConfigService } from '@nestjs/config';
import { Environmentariables } from '../../../common/configuration/environment.interface.js';
import { InjectRepository } from '@nestjs/typeorm';
import { RefreshToken } from '../entities/refreshToken.entity.js';
import { Repository } from 'typeorm';
import argon from 'argon2';
import { Injectable } from '@nestjs/common';

@Injectable()
export class GenerateTokenUseCase {
  constructor(
    @InjectRepository(RefreshToken)
    private readonly tokenRepo: Repository<RefreshToken>,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService<Environmentariables>,
  ) {}

  async execute(payload: JwtPayload) {
    const accessToken = await this.jwtService.signAsync(payload);
    const refreshToken = await this.jwtService.signAsync(
      {
        payload,
        type: 'refresh',
      },
      { expiresIn: this.configService.getOrThrow('jwtRefreshExpiresIn') },
    );

    const hashedRefreshToken = await argon.hash(refreshToken);
    await this.tokenRepo.save({
      user: { id: payload.id },
      tokenHash: hashedRefreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });
    return { accessToken, refreshToken };
  }
}
