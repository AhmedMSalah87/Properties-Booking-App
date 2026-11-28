import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Environmentariables } from './common/configuration/environment.interface.js';

@Injectable()
export class AppService {
  constructor(
    private readonly configService: ConfigService<Environmentariables>,
  ) {
    console.log(this.configService.getOrThrow('port'));
  }
  getHello(): string {
    return 'Hello World!';
  }
}
