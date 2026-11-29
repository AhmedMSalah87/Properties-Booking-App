import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from '../types/jwtPayload.type.js';
import { InjectRepository } from '@nestjs/typeorm';
import { RefreshToken } from '../entities/refreshToken.entity.js';
import { Repository } from 'typeorm';
import argon from 'argon2';
import { GenerateTokenUseCase } from './generateToken.useCase.js';

@Injectable()
export class RefreshTokenUseCase {
  constructor(
    private readonly jwtService: JwtService,
    @InjectRepository(RefreshToken)
    private readonly refreshTokenRepo: Repository<RefreshToken>,
    private readonly generateTokenUseCase: GenerateTokenUseCase,
  ) {}

  async execute(token: string) {
    //verify token
    let decodedToken: JwtPayload;
    try {
      decodedToken = await this.jwtService.verifyAsync<JwtPayload>(token);
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
    //check user in database
    const tokenDocument = await this.refreshTokenRepo.findOne({
      where: { user: { id: decodedToken.id } },
    });
    if (!tokenDocument) {
      throw new UnauthorizedException('User not exist. Missing refresh token');
    }
    //compare token with user token
    const isTokenMatched = await argon.verify(tokenDocument.tokenHash, token);
    if (!isTokenMatched) {
      throw new UnauthorizedException(
        'Invalid refresh token. token not matched',
      );
    }
    //generate new access and new refresh token
    const { accessToken, refreshToken } =
      await this.generateTokenUseCase.execute(decodedToken);

    return { accessToken, refreshToken };
  }
}
