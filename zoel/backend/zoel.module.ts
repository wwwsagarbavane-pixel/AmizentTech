import path from 'node:path';
import { ZoelController } from './zoel.controller';
import { ZoelService } from './zoel.service';

/**
 * Module wiring for NestJS or standalone Node integration of ZOEL AI.
 */
export function createZoelModule(zoelRootDir = path.resolve(__dirname, '..')) {
  const service = new ZoelService(zoelRootDir);
  const controller = new ZoelController(service);
  return { service, controller };
}
