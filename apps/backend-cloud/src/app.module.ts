import { DynamicModule, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { buildPostgresTypeOrmOptions } from './database/typeorm.config';
import { HealthController } from './health/health.controller';

function buildOptionalDatabaseImports(): DynamicModule[] {
  if (process.env.DB_ENABLED !== 'true') {
    return [];
  }

  return [
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: buildPostgresTypeOrmOptions,
    }),
  ];
}

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['../../.env', '.env'],
    }),
    ...buildOptionalDatabaseImports(),
  ],
  controllers: [HealthController],
})
export class AppModule {}
