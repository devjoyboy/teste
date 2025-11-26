import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { AsyncLocalStorage } from 'async_hooks';

export type UserRole = 'super_admin' | 'admin' | 'teacher' | 'student';

// Estrutura de dados que será injetada
interface RequestContext {
  tenantId: string;
  userId: string;
  role: UserRole;
}

@Injectable()
export class TenantContextService {
  // AsyncLocalStorage (ALS) garante o isolamento por requisição.
  private readonly als = new AsyncLocalStorage<RequestContext>();

  // Armazena e executa o restante do código da requisição
  run(context: RequestContext, callback: () => void) {
    this.als.run(context, callback);
  }

  // Lança erro se chamado fora de um contexto autenticado
  getContext(): RequestContext {
    const context = this.als.getStore();
    if (!context) {
      // Falha Rápida: Essencial para segurança
      throw new InternalServerErrorException('Tenant context not available. Auth required.');
    }
    return context;
  }

  getTenantId(): string {
    return this.getContext().tenantId;
  }

  getRole(): UserRole {
    return this.getContext().role;
  }
}