import { Injectable, Inject } from '@nestjs/common';
import { IStudentRepository } from '../domain/student.repository.interface';
import { Student } from '../domain/student.entity';
import { TenantContextService } from '../../tenant-context/tenant-context.service';

@Injectable()
export class CreateStudentUseCase {
    constructor(
        @Inject('IStudentRepository')
        private readonly studentRepository: IStudentRepository,
        private readonly tenantContext: TenantContextService,
    ) { }

    async execute(data: Partial<Student>): Promise<Student> {
        const tenantId = this.tenantContext.getTenantId();
        const student = new Student();
        Object.assign(student, data);
        student.tenantId = tenantId;
        student.status = 'ok';

        return this.studentRepository.create(student);
    }
}
