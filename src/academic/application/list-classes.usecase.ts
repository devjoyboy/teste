import { Injectable, Inject } from '@nestjs/common';
import { IClassRepository } from '../domain/class.repository.interface';
import { Class } from '../domain/class.entity';
import { TenantContextService } from '../../tenant-context/tenant-context.service';

@Injectable()
export class ListClassesUseCase {
    constructor(
        @Inject('IClassRepository')
        private readonly classRepository: IClassRepository,
        private readonly tenantContext: TenantContextService,
    ) { }

    async execute(): Promise<Class[]> {
        const tenantId = this.tenantContext.getTenantId();
        return this.classRepository.findAll(tenantId);
    }
}
