import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { IStudentRepository } from '../domain/student.repository.interface';
import { Student } from '../domain/student.entity';

@Injectable()
export class StudentPrismaRepository implements IStudentRepository {
    constructor(private readonly prisma: PrismaService) { }

    async create(student: Student): Promise<Student> {
        const created = await this.prisma.student.create({
            data: {
                name: student.name,
                cpf: student.cpf,
                birthDate: student.birthDate,
                status: student.status,
                tenantId: student.tenantId,
                classId: student.classId,
            },
        });
        return this.mapToEntity(created);
    }

    async findAll(tenantId: string): Promise<Student[]> {
        const students = await this.prisma.student.findMany({
            where: { tenantId },
        });
        return students.map(this.mapToEntity);
    }

    async findById(id: string): Promise<Student | null> {
        const student = await this.prisma.student.findUnique({
            where: { id },
        });
        return student ? this.mapToEntity(student) : null;
    }

    private mapToEntity(data: any): Student {
        const student = new Student();
        Object.assign(student, data);
        return student;
    }
}
