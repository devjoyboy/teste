import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { CreateStudentUseCase } from '../application/create-student.usecase';
import { ListStudentsUseCase } from '../application/list-students.usecase';
import { Student } from '../domain/student.entity';
import { TenantInjectorGuard } from '../../auth/tenant-injector/tenant-injector.guard';
import { RolesGuard } from '../../auth/roles/roles.guard';
import { Roles } from '../../auth/roles/roles.decorator';

@Controller('students')
@UseGuards(TenantInjectorGuard)
export class StudentsController {
    constructor(
        private readonly createStudentUseCase: CreateStudentUseCase,
        private readonly listStudentsUseCase: ListStudentsUseCase,
    ) { }

    @Post()
    @Roles('admin', 'teacher')
    @UseGuards(RolesGuard)
    async create(@Body() studentData: Partial<Student>) {
        return this.createStudentUseCase.execute(studentData);
    }

    @Get()
    @Roles('admin', 'teacher')
    @UseGuards(RolesGuard)
    async findAll() {
        return this.listStudentsUseCase.execute();
    }
}
