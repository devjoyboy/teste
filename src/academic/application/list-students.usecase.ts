import { Injectable, Inject } from '@nestjs/common';
import { IStudentRepository } from '../domain/student.repository.interface';
import { Student } from '../domain/student.entity';
import { TenantContextService } from '../../tenant-context/tenant-context.service';

@Injectable()
export class ListStudentsUseCase {
    constructor(
        @Inject('IStudentRepository')
        private readonly studentRepository: IStudentRepository,
        private readonly tenantContext: TenantContextService,
    ) { }

    async execute(): Promise<Student[]> {
        const tenantId = this.tenantContext.getTenantId();
        return this.studentRepository.findAll(tenantId);
    }
}
