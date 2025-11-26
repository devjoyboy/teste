// src/auth/roles.decorator.ts

import { SetMetadata } from '@nestjs/common';
import { UserRole } from '../../tenant-context/tenant-context.service';

export const ROLES_KEY = 'roles';

// Decorator: Define os papéis permitidos na rota
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);
export { UserRole };