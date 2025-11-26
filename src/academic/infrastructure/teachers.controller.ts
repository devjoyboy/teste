import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { CreateTeacherUseCase } from '../application/create-teacher.usecase';
import { ListTeachersUseCase } from '../application/list-teachers.usecase';
import { Teacher } from '../domain/teacher.entity';
import { TenantInjectorGuard } from '../../auth/tenant-injector/tenant-injector.guard';
import { RolesGuard } from '../../auth/roles/roles.guard';
import { Roles } from '../../auth/roles/roles.decorator';

@Controller('teachers')
@UseGuards(TenantInjectorGuard)
export class TeachersController {
    constructor(
        private readonly createTeacherUseCase: CreateTeacherUseCase,
        private readonly listTeachersUseCase: ListTeachersUseCase,
    ) { }

    @Post()
    @Roles('admin')
    @UseGuards(RolesGuard)
    async create(@Body() teacherData: Partial<Teacher>) {
        return this.createTeacherUseCase.execute(teacherData);
    }

    @Get()
    @Roles('admin', 'teacher')
    @UseGuards(RolesGuard)
    async findAll() {
        return this.listTeachersUseCase.execute();
    }
}
