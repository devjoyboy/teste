import { Injectable, Inject } from '@nestjs/common';
import { IClassRepository } from '../domain/class.repository.interface';
import { Class } from '../domain/class.entity';
import { TenantContextService } from '../../tenant-context/tenant-context.service';

@Injectable()
export class CreateClassUseCase {
    constructor(
        @Inject('IClassRepository')
        private readonly classRepository: IClassRepository,
        private readonly tenantContext: TenantContextService,
    ) { }

    async execute(data: Partial<Class>): Promise<Class> {
        const tenantId = this.tenantContext.getTenantId();
        const newClass = new Class();
        Object.assign(newClass, data);
        newClass.tenantId = tenantId;

        return this.classRepository.create(newClass);
    }
}
