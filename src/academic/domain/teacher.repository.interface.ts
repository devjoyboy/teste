import { Teacher } from './teacher.entity';

export interface ITeacherRepository {
    create(teacher: Teacher): Promise<Teacher>;
    findAll(tenantId: string): Promise<Teacher[]>;
}
