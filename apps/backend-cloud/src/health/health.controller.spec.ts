import 'reflect-metadata';
import { ConfigModule } from '@nestjs/config';
import { Test } from '@nestjs/testing';
import { UUID_ARTICULO_COMODIN, UUID_SYSTEM_BOT } from '@poslyon/domain-core';
import { describe, expect, it } from 'vitest';
import { HealthController } from './health.controller';

describe('HealthController', () => {
  it('responde ok en formato UTC e integra constantes de @poslyon/domain-core', async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [ConfigModule.forRoot({ ignoreEnvFile: true })],
      controllers: [HealthController],
    }).compile();

    const controller = moduleRef.get(HealthController);
    const result = controller.getHealth();

    expect(result.status).toBe('ok');
    expect(result.service).toBe('backend-cloud');
    expect(result.timestampUtc).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
    expect(result.systemIds.articuloComodin).toBe(UUID_ARTICULO_COMODIN);
    expect(result.systemIds.systemBot).toBe(UUID_SYSTEM_BOT);
  });
});
