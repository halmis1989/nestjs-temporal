import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TemporalModule } from 'nestjs-temporal-core';
import { OnboardingController } from './controllers/onboarding/onboarding.controller';
import { OnboardingService } from './services/onboarding/onboarding.service';

const path = require('path');
const fs = require('fs');

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT ?? '5432'),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [],
      synchronize: true,
    }),
    TemporalModule.register({
      connection: {
        address: 'localhost:7233',
        namespace: 'default',
      },
      taskQueue: 'main-queue',
      worker: {
        workflowsPath: path.join(__dirname, './workflows'),
        activityClasses: [],
        autoStart: true,
      },
    }),
  ],
  controllers: [AppController, OnboardingController],
  providers: [AppService, OnboardingService],
})
export class AppModule {}
