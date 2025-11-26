import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { IClassRepository } from '../domain/class.repository.interface';
import { Class } from '../domain/class.entity';

@Injectable()
export class ClassPrismaRepository implements IClassRepository {
    constructor(private readonly prisma: PrismaService) { }

    async create(classData: Class): Promise<Class> {
        const created = await this.prisma.class.create({
            data: {
                name: classData.name,
                year: classData.year,
                period: classData.period,
                tenantId: classData.tenantId,
                teacherId: classData.teacherId,
            },
        });
        return this.mapToEntity(created);
    }

    async findAll(tenantId: string): Promise<Class[]> {
        const classes = await this.prisma.class.findMany({
            where: { tenantId },
        });
        return classes.map(this.mapToEntity);
    }

    private mapToEntity(data: any): Class {
        const classEntity = new Class();
        Object.assign(classEntity, data);
        return classEntity;
    }
}
