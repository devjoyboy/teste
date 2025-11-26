import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ITeacherRepository } from '../domain/teacher.repository.interface';
import { Teacher } from '../domain/teacher.entity';

@Injectable()
export class TeacherPrismaRepository implements ITeacherRepository {
    constructor(private readonly prisma: PrismaService) { }

    async create(teacher: Teacher): Promise<Teacher> {
        const created = await this.prisma.teacher.create({
            data: {
                name: teacher.name,
                email: teacher.email,
                cpf: teacher.cpf,
                tenantId: teacher.tenantId,
            },
        });
        return this.mapToEntity(created);
    }

    async findAll(tenantId: string): Promise<Teacher[]> {
        const teachers = await this.prisma.teacher.findMany({
            where: { tenantId },
        });
        return teachers.map(this.mapToEntity);
    }

    private mapToEntity(data: any): Teacher {
        const teacher = new Teacher();
        Object.assign(teacher, data);
        return teacher;
    }
}
