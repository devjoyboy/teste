// src/auth/tenant-injector/tenant-injector.guard.ts

import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { TenantContextService } from '../../tenant-context/tenant-context.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class TenantInjectorGuard implements CanActivate {
  constructor(
    private readonly tenantContext: TenantContextService,
    private readonly jwtService: JwtService,
  ) { }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException('Token não fornecido');
    }

    try {
      const payload = await this.jwtService.verifyAsync(token, {
        secret: 'secretKey', // Em produção, usar env var!
      });

      const contextData = {
        tenantId: payload.tenantId,
        userId: payload.sub,
        role: payload.role,
      };

      // Injeta o contexto e permite que o NestJS prossiga
      return new Promise(resolve => {
        this.tenantContext.run(contextData, () => resolve(true));
      });
    } catch {
      throw new UnauthorizedException('Token inválido');
    }
  }

  private extractTokenFromHeader(request: any): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}