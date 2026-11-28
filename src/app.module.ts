import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import configMapping from './common/configuration/config-mapping.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Environmentariables } from './common/configuration/environment.interface.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { UserModule } from './modules/users/users.module.js';
import { CountryModule } from './modules/countries/countries.module.js';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';
import { AuthGuard } from './common/guards/auth.guard.js';
import { RequestIdMiddleware } from './common/middleware/requestId.middleware.js';
import { CityModule } from './modules/cities/cities.module.js';
import { CategoryModule } from './modules/categories/categories.module.js';
import { FilesUploadModule } from './modules/filesUpload/filesUpload.module.js';
import { HttpExceptionFilter } from './common/filters/httpException.filter.js';
import { TypeOrmExceptionFilter } from './common/filters/typeormException.filter.js';
import { UnitModule } from './modules/units/units.module.js';
import { IdempotencyModule } from './common/idempotency/idempotency.module.js';
import { BookingModule } from './modules/bookings/bookings.module.js';
import { RoleGuard } from './common/guards/role.guard.js';
import { ReviewModule } from './modules/reviews/reviews.module.js';
import { FileMailTransport, MailModule } from '@nestjs/mail';
import { NotificationModule } from './modules/notifications/notification.module.js';
import { MailExceptionFilter } from './common/filters/mailException.filter.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [configMapping] }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService<Environmentariables>) => ({
        type: 'postgres',
        host: configService.get<string>('dbHost'),
        database: configService.get<string>('dbName'),
        password: configService.get<string>('dbPassword'),
        port: configService.get<number>('dbPort'),
        username: configService.get<string>('dbUserName'),
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),
    MailModule.forRoot({
      transport: new FileMailTransport({ directory: 'src/emails' }),
      from: 'Booking App <noreply@example.com>',
    }),
    UserModule,
    AuthModule,
    CountryModule,
    CityModule,
    CategoryModule,
    FilesUploadModule,
    UnitModule,
    IdempotencyModule,
    BookingModule,
    ReviewModule,
    NotificationModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    { provide: APP_GUARD, useClass: AuthGuard },
    { provide: APP_GUARD, useClass: RoleGuard },
    { provide: APP_FILTER, useClass: HttpExceptionFilter },
    { provide: APP_FILTER, useClass: TypeOrmExceptionFilter },
    { provide: APP_FILTER, useClass: MailExceptionFilter },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestIdMiddleware).forRoutes('*');
  }
}
