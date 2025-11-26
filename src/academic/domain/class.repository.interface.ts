import { Class } from './class.entity';

export interface IClassRepository {
    create(classData: Class): Promise<Class>;
    findAll(tenantId: string): Promise<Class[]>;
}
