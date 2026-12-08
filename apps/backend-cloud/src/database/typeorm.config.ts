import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export function buildPostgresTypeOrmOptions(
  configService: ConfigService,
): TypeOrmModuleOptions {
  return {
    type: 'postgres',
    host: configService.get<string>('POSTGRES_HOST', 'localhost'),
    port: Number(configService.get<string>('POSTGRES_PORT', '5432')),
    username: configService.get<string>('POSTGRES_USER', 'poslyon'),
    password: configService.get<string>('POSTGRES_PASSWORD', 'poslyon_dev_password'),
    database: configService.get<string>('POSTGRES_DB', 'poslyon_cloud'),
    autoLoadEntities: true,
    synchronize: configService.get<string>('DB_SYNCHRONIZE', 'false') === 'true',
    // Regla O-25 (POSLyon): conexión en UTC estricto
    extra: {
      options: '-c timezone=UTC',
    },
  };
}
