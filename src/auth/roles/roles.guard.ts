// src/auth/roles/roles.guard.ts

import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY, UserRole } from './roles.decorator';
import { TenantContextService } from '../../tenant-context/tenant-context.service';

@Injectable()
export class RolesGuard implements CanActivate {
  // Injeta Reflector (para ler @Roles) e TenantContextService (para obter o role)
  constructor(
    private reflector: Reflector,
    private tenantContext: TenantContextService,
  ) { }

  canActivate(context: ExecutionContext): boolean {
    // 1. Pega os papéis requeridos na rota
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles) {
      return true;
    }

    // 2. Pega o papel do usuário logado (DIP)
    const userRole = this.tenantContext.getRole();

    // 3. Aplica a política de Autorização (RBAC)
    if (requiredRoles.includes(userRole) || userRole === 'super_admin') {
      return true;
    }

    throw new ForbiddenException(`Acesso negado. Papel '${userRole}' não tem permissão para esta ação.`);
  }
}