import { Module } from '@nestjs/common';
import { StudentsController } from './infrastructure/students.controller';
import { CreateStudentUseCase } from './application/create-student.usecase';
import { ListStudentsUseCase } from './application/list-students.usecase';
import { StudentPrismaRepository } from './infrastructure/student-prisma.repository';
import { TeachersController } from './infrastructure/teachers.controller';
import { CreateTeacherUseCase } from './application/create-teacher.usecase';
import { ListTeachersUseCase } from './application/list-teachers.usecase';
import { TeacherPrismaRepository } from './infrastructure/teacher-prisma.repository';
import { ClassesController } from './infrastructure/classes.controller';
import { CreateClassUseCase } from './application/create-class.usecase';
import { ListClassesUseCase } from './application/list-classes.usecase';
import { ClassPrismaRepository } from './infrastructure/class-prisma.repository';
import { TenantContextModule } from '../tenant-context/tenant-context.module';

@Module({
    imports: [TenantContextModule],
    controllers: [StudentsController, TeachersController, ClassesController],
    providers: [
        CreateStudentUseCase,
        ListStudentsUseCase,
        {
            provide: 'IStudentRepository',
            useClass: StudentPrismaRepository,
        },
        CreateTeacherUseCase,
        ListTeachersUseCase,
        {
            provide: 'ITeacherRepository',
            useClass: TeacherPrismaRepository,
        },
        CreateClassUseCase,
        ListClassesUseCase,
        {
            provide: 'IClassRepository',
            useClass: ClassPrismaRepository,
        },
    ],
})
export class AcademicModule { }
