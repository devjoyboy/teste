import { Student } from './student.entity';

export interface IStudentRepository {
    create(student: Student): Promise<Student>;
    findAll(tenantId: string): Promise<Student[]>;
    findById(id: string): Promise<Student | null>;
}
