import { ConfigService } from '@nestjs/config';
import { DataSource } from 'typeorm';
import { Environmentariables } from '../common/configuration/environment.interface.js';

const configService = new ConfigService<Environmentariables>();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: configService.getOrThrow('dbHost'),
  port: configService.getOrThrow('dbPort'),
  username: configService.getOrThrow('dbUserName'),
  password: configService.getOrThrow('dbPassword'),
  database: configService.getOrThrow('dbName'),
  synchronize: false, // Set to false in production to prevent data loss
  logging: true,
  entities: ['src/modules/**/entities/*.entity.ts'], // Path to your entities
  migrations: ['src/database/migrations/*{.js,.ts}'], // Path to where your migrations will live
});
