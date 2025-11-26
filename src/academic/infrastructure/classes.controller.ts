import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { CreateClassUseCase } from '../application/create-class.usecase';
import { ListClassesUseCase } from '../application/list-classes.usecase';
import { Class } from '../domain/class.entity';
import { TenantInjectorGuard } from '../../auth/tenant-injector/tenant-injector.guard';
import { RolesGuard } from '../../auth/roles/roles.guard';
import { Roles } from '../../auth/roles/roles.decorator';

@Controller('classes')
@UseGuards(TenantInjectorGuard)
export class ClassesController {
    constructor(
        private readonly createClassUseCase: CreateClassUseCase,
        private readonly listClassesUseCase: ListClassesUseCase,
    ) { }

    @Post()
    @Roles('admin')
    @UseGuards(RolesGuard)
    async create(@Body() classData: Partial<Class>) {
        return this.createClassUseCase.execute(classData);
    }

    @Get()
    @Roles('admin', 'teacher')
    @UseGuards(RolesGuard)
    async findAll() {
        return this.listClassesUseCase.execute();
    }
}
