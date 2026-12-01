import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { CreateUserDto } from './dto/registerUser.dto.js';
import { UserLoginDto } from './dto/login.dto.js';
import { Public } from '../../common/decorators/public.decorator.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('signup')
  async register(@Body() data: CreateUserDto) {
    return await this.authService.register(data);
  }

  @Public()
  @Post('signin')
  async login(@Body() data: UserLoginDto) {
    return await this.authService.login(data);
  }

  @Post('refresh-token')
  async useRefreshToken(@Body() token: string) {
    return await this.authService.useRefreshToken(token);
  }
}
