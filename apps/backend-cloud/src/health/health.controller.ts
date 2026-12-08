import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  UUID_ARTICULO_COMODIN,
  UUID_SYSTEM_BOT,
} from '@poslyon/domain-core';

export interface HealthResponse {
  status: 'ok';
  service: 'backend-cloud';
  timestampUtc: string;
  database: 'enabled' | 'disabled';
  systemIds: {
    articuloComodin: string;
    systemBot: string;
  };
}

@Controller('health')
export class HealthController {
  constructor(private readonly configService: ConfigService) {}

  @Get()
  getHealth(): HealthResponse {
    const dbEnabled = this.configService.get<string>('DB_ENABLED', 'false') === 'true';

    return {
      status: 'ok',
      service: 'backend-cloud',
      timestampUtc: new Date().toISOString(),
      database: dbEnabled ? 'enabled' : 'disabled',
      systemIds: {
        articuloComodin: UUID_ARTICULO_COMODIN,
        systemBot: UUID_SYSTEM_BOT,
      },
    };
  }
}
