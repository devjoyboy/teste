import { Injectable, Inject } from '@nestjs/common';
import { ITeacherRepository } from '../domain/teacher.repository.interface';
import { Teacher } from '../domain/teacher.entity';
import { TenantContextService } from '../../tenant-context/tenant-context.service';

@Injectable()
export class CreateTeacherUseCase {
    constructor(
        @Inject('ITeacherRepository')
        private readonly teacherRepository: ITeacherRepository,
        private readonly tenantContext: TenantContextService,
    ) { }

    async execute(data: Partial<Teacher>): Promise<Teacher> {
        const tenantId = this.tenantContext.getTenantId();
        const teacher = new Teacher();
        Object.assign(teacher, data);
        teacher.tenantId = tenantId;

        return this.teacherRepository.create(teacher);
    }
}
