// src/tenant-context/tenant-context.module.ts

import { Module } from '@nestjs/common';
import { TenantContextService } from './tenant-context.service';

@Module({
  providers: [TenantContextService],
  exports: [TenantContextService], // Exporta para Guards e Services
})
export class TenantContextModule {}