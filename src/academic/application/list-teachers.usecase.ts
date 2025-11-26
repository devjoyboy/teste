import { Injectable, Inject } from '@nestjs/common';
import { ITeacherRepository } from '../domain/teacher.repository.interface';
import { Teacher } from '../domain/teacher.entity';
import { TenantContextService } from '../../tenant-context/tenant-context.service';

@Injectable()
export class ListTeachersUseCase {
    constructor(
        @Inject('ITeacherRepository')
        private readonly teacherRepository: ITeacherRepository,
        private readonly tenantContext: TenantContextService,
    ) { }

    async execute(): Promise<Teacher[]> {
        const tenantId = this.tenantContext.getTenantId();
        return this.teacherRepository.findAll(tenantId);
    }
}
