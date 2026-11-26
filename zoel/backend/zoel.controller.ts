import { ZoelService, ZoelChatRequestDto } from './zoel.service';

/**
 * NestJS-compatible controller contract for ZOEL AI Knowledge Engine.
 * Mirrors the live Express endpoints at /api/zoel/health and /api/zoel/chat.
 */
export class ZoelController {
  constructor(private readonly zoelService: ZoelService) {}

  getHealth() {
    return this.zoelService.getHealth();
  }

  async chat(body: ZoelChatRequestDto) {
    return this.zoelService.handleChat(body);
  }
}
