import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding database...');

    // 1. Criar Tenant
    const tenant = await prisma.tenant.create({
        data: {
            name: 'Escola Exemplo',
            cnpj: '12.345.678/0001-90',
            status: 'active',
        },
    });

    console.log(`Tenant created: ${tenant.id}`);

    // 2. Criar Usuários
    const users = [
        {
            name: 'Super Admin',
            email: 'super@allexus.com',
            password: '123',
            role: 'super_admin',
            avatarUrl: 'https://i.pravatar.cc/150?u=super',
        },
        {
            name: 'Admin User',
            email: 'admin@escola.com',
            password: '123',
            role: 'admin',
            avatarUrl: 'https://i.pravatar.cc/150?u=admin',
        },
        {
            name: 'Teacher User',
            email: 'teacher@escola.com',
            password: '123',
            role: 'teacher',
            avatarUrl: 'https://i.pravatar.cc/150?u=teacher',
        },
        {
            name: 'Student User',
            email: 'student@escola.com',
            password: '123',
            role: 'student',
            avatarUrl: 'https://i.pravatar.cc/150?u=student',
        },
    ];

    for (const u of users) {
        await prisma.user.create({
            data: {
                ...u,
                tenantId: tenant.id,
            },
        });
        console.log(`User created: ${u.email} / ${u.password} (${u.role})`);
    }

    // 3. Criar Perfil de Professor
    const teacherUser = users.find(u => u.role === 'teacher');
    if (teacherUser) {
        await prisma.teacher.create({
            data: {
                name: teacherUser.name,
                email: teacherUser.email,
                tenantId: tenant.id,
            },
        });
        console.log('Teacher profile created.');
    }

    // 4. Criar Perfil de Aluno
    const studentUser = users.find(u => u.role === 'student');
    if (studentUser) {
        await prisma.student.create({
            data: {
                name: studentUser.name,
                // email removido pois não existe no schema Student
                tenantId: tenant.id,
                status: 'ok',
            },
        });
        console.log('Student profile created.');
    }
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
