import { User, Role, Tenant, Student, Class, Installment, Subject, Teacher, Responsible, Grade, AttendanceRecord, Communication, SchoolProfile, SchoolSettings, CalendarEvent, FeedPost } from '../types';
import { UsersIcon, CalendarDaysIcon, MegaphoneIcon } from '../components/icons';


export const MOCK_USERS: User[] = [
  { id: 'user-1', name: 'Super Admin', email: 'super@allexus.school', role: Role.SUPER_ADMIN, avatarUrl: 'https://i.pravatar.cc/150?u=user-1', phone: '(11) 98765-4321', birthDate: '1980-01-01', address: 'Rua Principal, 123, São Paulo, SP', password: 'superadminpassword' },
  { id: 'user-2', name: 'Formando Cidadãos', email: 'maria@escolaalpha.com', role: Role.ADMIN, tenantId: 'tenant-1', avatarUrl: '/school-logo.png', phone: '(81) 91234-5678', birthDate: '1985-05-10', address: 'Av. Boa Viagem, 500, Recife, PE', password: 'adminpassword' },
  { id: 'user-3', name: 'Luiza Silva', email: 'pedro@escolaalpha.com', role: Role.TEACHER, tenantId: 'tenant-1', avatarUrl: 'https://i.pravatar.cc/150?u=user-3', phone: '(81) 92345-6789', birthDate: '1992-01-20', address: 'Rua das Flores, 456, Recife, PE', password: 'teacherpassword' },
  { id: 'user-4', name: 'Ana Pereira', email: 'ana@email.com', role: Role.PARENT, tenantId: 'tenant-1', avatarUrl: 'https://i.pravatar.cc/150?u=user-4', phone: '(81) 93456-7890', birthDate: '1990-03-15', address: 'Rua do Sol, 789, Olinda, PE', password: 'parentpassword' },
];

export const MOCK_TENANTS: Tenant[] = [
  { id: 'tenant-1', name: 'Escola Alpha', cnpj: '11.111.111/0001-11', address: 'Av. Boa Viagem, 500', phone: '(81) 3322-1100', levels: ['Educação Infantil (Créche e Pré-escola)', 'Fundamental I (1° ao 5° Ano)'], shifts: ['Manhã', 'Tarde'], initialFee: 250.00, email: 'alpha@escola.com', username: 'escolaalpha', password: 'password123', status: 'active', createdAt: '2023-01-15', plan: 'Premium', lastAccess: '2024-11-10T10:00:00Z' },
  { id: 'tenant-2', name: 'Colégio Beta', cnpj: '22.222.222/0001-22', address: 'Rua do Sol, 250', phone: '(81) 3322-1101', levels: ['Fundamental I (1° ao 5° Ano)'], shifts: ['Manhã'], initialFee: 300.00, email: 'beta@escola.com', username: 'colegiobeta', password: 'password123', status: 'active', createdAt: '2023-02-20', plan: 'Premium', lastAccess: '2024-11-11T09:30:00Z' },
  { id: 'tenant-3', name: 'Instituto Gamma', cnpj: '33.333.333/0001-33', address: 'Praça da Matriz, 10', phone: '(81) 3322-1102', levels: ['Educação Infantil (Créche e Pré-escola)'], shifts: ['Tarde'], initialFee: 180.00, email: 'gamma@escola.com', username: 'institutogamma', password: 'password123', status: 'inactive', createdAt: '2023-03-10', plan: 'Gratuito', lastAccess: '2024-10-01T15:00:00Z' },
  { id: 'tenant-4', name: 'Escola Delta', cnpj: '44.444.444/0001-44', address: 'Av. dos Sonhos, 123', phone: '(81) 3322-1103', levels: ['Educação Infantil (Créche e Pré-escola)'], shifts: ['Manhã', 'Tarde'], initialFee: 220.00, email: 'delta@escola.com', username: 'escoladelta', password: 'password123', status: 'active', createdAt: '2024-08-01', plan: 'Trial', lastAccess: '2024-11-05T11:00:00Z' },
];

export const MOCK_SUPER_ADMIN_STATS = {
    totalTenants: MOCK_TENANTS.length,
    monthlyRevenue: 12550.00,
    newUsers: 84,
    activePlans: MOCK_TENANTS.filter(t => t.plan === 'Premium').length,
};

export const MOCK_PLAN_DISTRIBUTION = [
    { name: 'Premium', value: MOCK_TENANTS.filter(t => t.plan === 'Premium').length, color: '#3b82f6' },
    { name: 'Gratuito', value: MOCK_TENANTS.filter(t => t.plan === 'Gratuito').length, color: '#f59e0b' },
    { name: 'Trial', value: MOCK_TENANTS.filter(t => t.plan === 'Trial').length, color: '#22c55e' },
];

export const MOCK_USER_ROLE_DISTRIBUTION = [
    { name: 'Admins', value: 4, color: '#3b82f6' },
    { name: 'Professores', value: 87, color: '#8b5cf6' },
    { name: 'Responsáveis', value: 215, color: '#ec4899' },
];

export const MOCK_RESPONSIBLES: Responsible[] = [
    { id: 'resp-1', relationship: 'Mãe', name: 'Bianca Franca Melo', cpf: '111.222.333-44', phone: '(81) 99123-4567', address: 'Rua das Flores, 123', profession: 'Advogada' },
    { id: 'resp-2', relationship: 'Pai', name: 'João Pedro Melo', cpf: '222.333.444-55', phone: '(81) 98765-4321', address: 'Rua das Flores, 123', profession: 'Engenheiro' },
];

export const MOCK_CLASSES_DETAILED: Class[] = [
    { id: 'class-inf-1', name: 'Infantil 1', year: 2025, period: 'Manhã', category: 'Infantil', studentCount: 15 },
    { id: 'class-inf-2', name: 'Infantil 2', year: 2025, period: 'Manhã', category: 'Infantil', studentCount: 17 },
    { id: 'class-inf-3', name: 'Infantil 3', year: 2025, period: 'Manhã', category: 'Infantil', studentCount: 12 },
    { id: 'class-inf-4', name: 'Infantil 4', year: 2025, period: 'Tarde', category: 'Infantil', studentCount: 14 },
    { id: 'class-1-ano', name: '1º Ano', year: 2025, period: 'Manhã', category: 'Fundamental I', studentCount: 15 },
    { id: 'class-2-ano', name: '2º Ano', year: 2025, period: 'Manhã', category: 'Fundamental I', studentCount: 18 },
    { id: 'class-3-ano', name: '3º Ano', year: 2025, period: 'Manhã', category: 'Fundamental I', studentCount: 21 },
];


export const MOCK_STUDENTS: Student[] = [
    { id: '00001', name: 'Ellie Franca Melo', cpf: '123.456.789-10', birthDate: '2019-04-04', gender: 'Feminino', bloodType: 'AB+', observations: 'Possui intolerância a lactose e TDAH.', avatarUrl: 'https://i.pravatar.cc/150?u=student-1', educationCategory: 'Infantil', shift: 'Tarde', classId: 'class-inf-4', responsibles: [MOCK_RESPONSIBLES[0], MOCK_RESPONSIBLES[1]], paymentDueDate: 20, status: 'pending' },
    { id: '00002', name: 'Matheus Santos Silva', cpf: '123.456.789-10', birthDate: '2019-10-10', gender: 'Masculino', bloodType: 'O+', observations: '', avatarUrl: 'https://i.pravatar.cc/150?u=student-2', educationCategory: 'Infantil', shift: 'Manhã', classId: 'class-inf-4', responsibles: [], paymentDueDate: 20, status: 'ok' },
    { id: '00003', name: 'Eliza Amorim Neves', cpf: '123.456.789-10', birthDate: '2020-07-05', gender: 'Feminino', bloodType: 'A+', observations: '', avatarUrl: 'https://i.pravatar.cc/150?u=student-3', educationCategory: 'Infantil', shift: 'Tarde', classId: 'class-inf-3', responsibles: [], paymentDueDate: 20, status: 'ok' },
    { id: '00004', name: 'André Luiz Albuquerque', cpf: '123.456.789-10', birthDate: '2018-05-15', gender: 'Feminino', bloodType: 'B-', observations: '', avatarUrl: 'https://i.pravatar.cc/150?u=student-4', educationCategory: 'Fundamental I', shift: 'Manhã', classId: 'class-1-ano', responsibles: [], paymentDueDate: 20, status: 'ok' },
    { id: '00005', name: 'Luiza Andrade Santos', cpf: '123.456.789-10', birthDate: '2016-02-02', gender: 'Feminino', bloodType: 'AB-', observations: '', avatarUrl: 'https://i.pravatar.cc/150?u=student-5', educationCategory: 'Fundamental I', shift: 'Tarde', classId: 'class-3-ano', responsibles: [], paymentDueDate: 20, status: 'ok' },
    { id: '00006', name: 'Lucas Barbosa Silva', cpf: '123.456.789-10', birthDate: '2016-05-05', gender: 'Masculino', bloodType: 'O-', observations: '', avatarUrl: 'https://i.pravatar.cc/150?u=student-6', educationCategory: 'Fundamental I', shift: 'Tarde', classId: 'class-3-ano', responsibles: [], paymentDueDate: 20, status: 'ok' },
    { id: '00007', name: 'Amanda Maria Souza', cpf: '123.456.789-10', birthDate: '2021-11-22', gender: 'Feminino', bloodType: 'A-', observations: '', avatarUrl: 'https://i.pravatar.cc/150?u=student-7', educationCategory: 'Infantil', shift: 'Manhã', classId: 'class-inf-2', responsibles: [], paymentDueDate: 20, status: 'ok' },
];

export const MOCK_INSTALLMENTS: Installment[] = [
    { id: 'inst-1', studentId: '00001', studentName: 'Ellie Franca Melo', cpf: '123.456.789-10', shift: 'Tarde', className: 'Infantil 4', dueDate: '2025-04-20', status: 'Em Atraso' },
    { id: 'inst-2', studentId: '00002', studentName: 'Matheus Santos Silva', cpf: '123.456.789-10', shift: 'Manhã', className: 'Infantil 4', dueDate: '2025-04-20', status: 'Pago' },
    { id: 'inst-3', studentId: '00003', studentName: 'Eliza Amorim Neves', cpf: '123.456.789-10', shift: 'Tarde', className: 'Infantil 3', dueDate: '2025-04-20', status: 'Pago' },
    { id: 'inst-4', studentId: '00004', studentName: 'André Luiz Albuquerque', cpf: '123.456.789-10', shift: 'Manhã', className: '1º Ano', dueDate: '2025-04-20', status: 'Pendente' },
    { id: 'inst-5', studentId: '00005', studentName: 'Luiza Andrade Santos', cpf: '123.456.789-10', shift: 'Tarde', className: '3º Ano', dueDate: '2025-04-20', status: 'Pago' },
    { id: 'inst-6', studentId: '00006', studentName: 'Lucas Barbosa Silva', cpf: '123.456.789-10', shift: 'Tarde', className: '3º Ano', dueDate: '2025-04-20', status: 'Pago' },
    { id: 'inst-7', studentId: '00007', studentName: 'Amanda Maria Souza', cpf: '123.456.789-10', shift: 'Manhã', className: 'Infantil 2', dueDate: '2025-04-20', status: 'Pendente' },
];

export const MOCK_FINANCIAL_OVERVIEW = [
  { month: 'Jan', revenue: 40000, expenses: 24000 },
  { month: 'Fev', revenue: 30000, expenses: 13980 },
  { month: 'Mar', revenue: 50000, expenses: 38000 },
  { month: 'Abr', revenue: 27800, expenses: 19080 },
  { month: 'Mai', revenue: 18900, expenses: 14800 },
  { month: 'Jun', revenue: 23900, expenses: 18000 },
  { month: 'Jul', revenue: 34900, expenses: 23000 },
];

export const MOCK_STUDENT_PROPORTIONS_DATA = [
  { name: '44%', value: 120, students: 120 },
  { name: '56%', value: 154, students: 154 }
];
export const MOCK_STUDENT_PROPORTIONS_COLORS = ['#3b82f6', '#8b5cf6']; // Blue-500, Violet-500

export const MOCK_SHIFT_PROPORTIONS_DATA = [
  { name: '57% Manhã', value: 156, students: 156 },
  { name: '43% Tarde', value: 118, students: 118 }
];
export const MOCK_SHIFT_PROPORTIONS_COLORS = ['#f59e0b', '#f97316']; // Amber-500, Orange-500


export const MOCK_SUBJECT_AVERAGES = [
    { name: 'Matemática', average: 8.5, color: 'bg-blue-500' },
    { name: 'Português', average: 7.8, color: 'bg-teal-500' },
    { name: 'Ciências', average: 9.2, color: 'bg-amber-500' },
    { name: 'História', average: 8.1, color: 'bg-red-500' },
];

export const MOCK_TOP_STUDENTS = [
    { id: 'ts-1', name: 'Leonardo Silva M...', grade: 10.0, class: '4º Ano', avatarUrl: 'https://i.pravatar.cc/150?u=ts-1' },
    { id: 'ts-2', name: 'Ellie Franca Melo', grade: 9.5, class: 'Infantil 4', avatarUrl: 'https://i.pravatar.cc/150?u=student-1' },
    { id: 'ts-3', name: 'Luiza Angela And...', grade: 9.5, class: '5º Ano', avatarUrl: 'https://i.pravatar.cc/150?u=ts-3' },
    { id: 'ts-4', name: 'Raíssa Laís Silva', grade: 9.0, class: 'Infantil 4', avatarUrl: 'https://i.pravatar.cc/150?u=ts-4' },
    { id: 'ts-5', name: 'Arthur Miguel Sil...', grade: 9.0, class: '5º Ano', avatarUrl: 'https://i.pravatar.cc/150?u=ts-5' },
];

export const MOCK_PROJECT_STATUS = {
    total: 20,
    data: [
        { name: 'Concluídos', value: 13, color: '#22c55e' },
        { name: 'Em Andamento', value: 5, color: '#f59e0b' },
        { name: 'Não iniciados', value: 2, color: '#e5e7eb' },
    ]
};

export const MOCK_SUBJECTS_LIST: Pick<Subject, 'id' | 'name'>[] = [
    { id: 'sub-1', name: 'Português' }, { id: 'sub-2', name: 'Matemática' },
    { id: 'sub-3', name: 'História' }, { id: 'sub-4', name: 'Geografia' },
    { id: 'sub-5', name: 'Ciências' }, { id: 'sub-6', name: 'Inglês' },
    { id: 'sub-7', name: 'Artes' }, { id: 'sub-8', name: 'Ballet' },
    { id: 'sub-9', name: 'Judô' },
];

export const MOCK_SUBJECTS: Subject[] = [
    { id: 'sub-1', name: 'Português', imageUrl: '/subjects/portugues.jpg', isExtracurricular: false, value: null },
    { id: 'sub-2', name: 'Matemática', imageUrl: '/subjects/matematica.jpg', isExtracurricular: false, value: null },
    { id: 'sub-3', name: 'História', imageUrl: '/subjects/historia.jpg', isExtracurricular: false, value: null },
    { id: 'sub-4', name: 'Geografia', imageUrl: '/subjects/geografia.jpg', isExtracurricular: false, value: null },
    { id: 'sub-5', name: 'Ciências', imageUrl: '/subjects/ciencias.jpg', isExtracurricular: false, value: null },
    { id: 'sub-6', name: 'Inglês', imageUrl: '/subjects/ingles.jpg', isExtracurricular: false, value: null },
    { id: 'sub-7', name: 'Artes', imageUrl: '/subjects/artes.jpg', isExtracurricular: false, value: null },
    { id: 'sub-8', name: 'Natação', imageUrl: '/subjects/natacao.jpg', isExtracurricular: true, value: 50 },
];


export const MOCK_GRADES: Grade[] = [
    { subjectId: 'sub-1', subjectName: 'Português', units: [{ unit: 1, grade: 8.5 }, { unit: 2, grade: 7.5 }, { unit: 3, grade: 8.0 }, { unit: 4, grade: 10.0 }] },
    { subjectId: 'sub-2', subjectName: 'Matemática', units: [{ unit: 1, grade: 8.5 }, { unit: 2, grade: 8.0 }, { unit: 3, grade: 9.0 }, { unit: 4, grade: 9.5 }] },
    // FIX: Changed `name` to `subjectName` to match the `Grade` type definition.
    { subjectId: 'sub-3', subjectName: 'História', units: [{ unit: 1, grade: 10.0 }, { unit: 2, grade: 9.0 }, { unit: 3, grade: 9.0 }, { unit: 4, grade: 9.0 }] },
    { subjectId: 'sub-4', subjectName: 'Geografia', units: [{ unit: 1, grade: 7.5 }, { unit: 2, grade: 8.5 }, { unit: 3, grade: 7.0 }, { unit: 4, grade: 4.5 }] },
    { subjectId: 'sub-5', subjectName: 'Ciências', units: [{ unit: 1, grade: 8.0 }, { unit: 2, grade: 9.5 }, { unit: 3, grade: 9.5 }, { unit: 4, grade: 8.0 }] },
    { subjectId: 'sub-6', subjectName: 'Inglês', units: [{ unit: 1, grade: 9.5 }, { unit: 2, grade: 8.5 }, { unit: 3, grade: 9.0 }, { unit: 4, grade: 10.0 }] },
    { subjectId: 'sub-7', subjectName: 'Artes', units: [{ unit: 1, grade: 8.0 }, { unit: 2, grade: 4.0 }, { unit: 3, grade: 10.0 }, { unit: 4, grade: 6.0 }] },
];

export const MOCK_ATTENDANCE: AttendanceRecord[] = [
     { subjectId: 'sub-1', subjectName: 'Português', bimesters: [{ bimester: 1, absences: 2, frequency: 96 }, { bimester: 2, absences: 1, frequency: 98 }, { bimester: 3, absences: 3, frequency: 94 }, { bimester: 4, absences: 0, frequency: 100 }] },
     { subjectId: 'sub-2', subjectName: 'Matemática', bimesters: [{ bimester: 1, absences: 1, frequency: 98 }, { bimester: 2, absences: 0, frequency: 100 }, { bimester: 3, absences: 1, frequency: 98 }, { bimester: 4, absences: 0, frequency: 100 }] },
     // ... add more for other subjects
];


export const MOCK_TEACHERS: Teacher[] = [
    { id: 'teacher-1', name: 'Maria Menezes', cpf: '123.456.789-10', birthDate: '1989-04-04', gender: 'Feminino', email: 'maria.menezes@example.com', phone: '(81) 99105-1314', educationLevel: 'Graduação', fieldOfStudy: 'Faculdade de Letras e História', subjects: [MOCK_SUBJECTS_LIST[0], MOCK_SUBJECTS_LIST[2]], username: 'M.Menezes25', avatarUrl: 'https://i.pravatar.cc/150?u=teacher-1', classes: [{id: 'class-inf-1', name: 'Infantil 1'}, {id: 'class-inf-2', name: 'Infantil 2'}] },
    { id: 'teacher-2', name: 'José Alves', cpf: '123.456.789-11', birthDate: '1985-06-15', gender: 'Masculino', email: 'jose.alves@example.com', phone: '(81) 99105-1314', educationLevel: 'Mestrado', fieldOfStudy: 'Ciências da Computação', subjects: [MOCK_SUBJECTS_LIST[1]], username: 'J.Alves85', avatarUrl: 'https://i.pravatar.cc/150?u=teacher-2' },
    { id: 'teacher-3', name: 'Luiza Silva', cpf: '123.456.789-12', birthDate: '1992-01-20', gender: 'Feminino', email: 'pedro@escolaalpha.com', phone: '(81) 99105-1314', educationLevel: 'Graduação', fieldOfStudy: 'História e Geografia', subjects: [MOCK_SUBJECTS_LIST[3]], username: 'L.Silva92', avatarUrl: 'https://i.pravatar.cc/150?u=user-3', classes: [{id: 'class-inf-3', name: 'Infantil 3'}, {id: 'class-inf-4', name: 'Infantil 4'}]},
    { id: 'teacher-4', name: 'Joaquim Alves', cpf: '123.456.789-13', birthDate: '1980-11-30', gender: 'Masculino', email: 'joaquim.alves@example.com', phone: '(81) 99105-1314', educationLevel: 'Doutorado', fieldOfStudy: 'Biologia', subjects: [MOCK_SUBJECTS_LIST[4]], username: 'J.Alves80', avatarUrl: 'https://i.pravatar.cc/150?u=teacher-4' },
    { id: 'teacher-5', name: 'Iracema Silva', cpf: '123.456.789-14', birthDate: '1995-07-22', gender: 'Feminino', email: 'iracema.silva@example.com', phone: '(81) 99105-1314', educationLevel: 'Graduação', fieldOfStudy: 'Educação Física', subjects: [MOCK_SUBJECTS_LIST[8]], username: 'I.Silva95', avatarUrl: 'https://i.pravatar.cc/150?u=teacher-5' },
    { id: 'teacher-6', name: 'Maria Joaquina', cpf: '123.456.789-15', birthDate: '1978-09-01', gender: 'Feminino', email: 'maria.joaquina@example.com', phone: '(81) 99105-1314', educationLevel: 'Pós-graduação', fieldOfStudy: 'Artes Cênicas', subjects: [MOCK_SUBJECTS_LIST[6]], username: 'M.Joaquina78', avatarUrl: 'https://i.pravatar.cc/150?u=teacher-6' },
    { id: 'teacher-7', name: 'Isadora Bezerra', cpf: '123.456.789-16', birthDate: '1998-03-12', gender: 'Feminino', email: 'isadora.bezerra@example.com', phone: '(81) 99105-1314', educationLevel: 'Graduação', fieldOfStudy: 'Letras - Inglês', subjects: [MOCK_SUBJECTS_LIST[5]], username: 'I.Bezerra98', avatarUrl: 'https://i.pravatar.cc/150?u=teacher-7' },
    { id: 'teacher-8', name: 'Marcelo Saraiva', cpf: '123.456.789-17', birthDate: '1982-12-08', gender: 'Masculino', email: 'marcelo.saraiva@example.com', phone: '(81) 99105-1314', educationLevel: 'Mestrado', fieldOfStudy: 'História Social', subjects: [MOCK_SUBJECTS_LIST[2]], username: 'M.Saraiva82', avatarUrl: 'https://i.pravatar.cc/150?u=teacher-8' },
];

export const MOCK_COMMUNICATIONS: Communication[] = [
    { id: 'comm-1', senderName: 'Jardim Aprendizado', senderAvatar: '/school-logo.png', senderInfo: 'Geral', title: 'Reunião de Pais e Mestres', message: 'Temos o prazer de convidá-los para nossa Reunião de Pais e Mestres, que acontecerá no dia 24/10 às 19:30 no auditório da escola. Nessa oportunidade, vocês terão a chance de...', date: '2025-02-01', target: 'Geral' },
    { id: 'comm-2', senderName: 'Maria Helena', senderAvatar: 'https://i.pravatar.cc/150?u=teacher-1', senderInfo: 'Infantil 2 - 00003', title: 'Lembrete', message: 'Prezado pai ou responsável, Gostaria de lembrar para que na próxima quinta-feira, dia 20, as crianças venham com pintura nos rostos. Favor não esquecer de que o material de pintura deve ser enviado com o fardamento.', date: '2025-02-01', target: 'Pais e Responsáveis' },
    { id: 'comm-3', senderName: 'Luiza Silva', senderAvatar: 'https://i.pravatar.cc/150?u=user-3', senderInfo: 'Ellie Franca Melo - 00001', title: 'Desatenção', message: 'Prezado(a) Responsável, Tenho observado que Ellie encontra-se um pouco dispersa durante as atividades em sala de aula. Ela está precisando do seu desempenho. Gostaria de agendar uma reunião para conversarmos sobre o assunto...', date: '2025-02-01', target: 'Pais e Responsáveis' },
    { id: 'comm-4', senderName: 'Jardim Aprendizado', senderAvatar: '/school-logo.png', senderInfo: 'Geral', title: 'Passeio Escolar', message: 'Prezado(a) pai ou responsável, Estamos nos aproximando do passeio escolar e gostaríamos de informar que ainda não recebemos o pagamento...', date: '2025-02-01', target: 'Geral' },
];

export const MOCK_SCHOOL_PROFILE: SchoolProfile = {
    name: 'Jardim Aprendizado',
    cnpj: '123.456.789-0001-23',
    address: 'Av. das Flores 1079, Jardim Boa Vista',
    phone1: '(81) 99123-4567',
    phone2: '(81) 99765-4321',
    logoUrl: '/school-logo.png',
};

export const MOCK_SCHOOL_SETTINGS: SchoolSettings = {
    educationLevels: ['Infantil', 'Fundamental I', 'Fundamental II'],
    shifts: ['Manhã', 'Tarde'],
    initialFee: 150.00,
    loginEmail: 'JardimAprendizado@gmail.com',
    loginUser: 'JAprendizado',
};

// FIX: Added mock calendar events to resolve compilation error
export const MOCK_CALENDAR_EVENTS: CalendarEvent[] = [
    { id: 'evt-1', date: '2024-11-04', type: 'Reunião', title: 'Reunião de Pais e Mestres', description: 'Discussão sobre o desempenho do 3º bimestre.', color: 'bg-purple-500', icon: UsersIcon },
    { id: 'evt-2', date: '2024-11-09', type: 'Aniversário', title: 'Aniversário da Escola', color: 'bg-purple-500', icon: MegaphoneIcon },
    { id: 'evt-3', date: '2024-11-19', type: 'Passeio Escolar', title: 'Passeio ao Museu', description: 'Passeio escolar para alunos do Fundamental I.', color: 'bg-teal-500', icon: CalendarDaysIcon },
    { id: 'evt-4', date: '2024-11-22', type: 'Outros', title: 'Feira de Ciências', color: 'bg-amber-500', icon: MegaphoneIcon },
    { id: 'evt-5', date: '2024-11-23', type: 'Outros', title: 'Apresentação de Ballet', color: 'bg-amber-500', icon: MegaphoneIcon },
];

export const MOCK_FEED_POSTS: FeedPost[] = [
  {
    id: 'post-1',
    authorName: 'Luiza Silva',
    authorAvatar: 'https://i.pravatar.cc/150?u=user-3',
    classTags: ['Infantil 4'],
    text: 'Explorando o mundo sem sair da sala! Hoje, nossa turma descobriu novos continentes e culturas na aula de Geografia. O conhecimento é o passaporte para o mundo!',
    images: ['https://picsum.photos/seed/geography1/600/400', 'https://picsum.photos/seed/geography2/600/400'],
    timestamp: '2025-11-11T10:00:00Z',
  },
  {
    id: 'post-2',
    authorName: 'Maria Menezes',
    authorAvatar: 'https://i.pravatar.cc/150?u=teacher-1',
    classTags: ['Infantil 1', 'Infantil 2'],
    text: 'Nossa aula de artes hoje foi uma explosão de cores e criatividade! 🎨 Fizemos pinturas com os dedos e o resultado foi incrível. Orgulho desses pequenos artistas!',
    images: ['https://picsum.photos/seed/artsy1/600/400'],
    timestamp: '2025-11-10T15:30:00Z',
  },
    {
    id: 'post-3',
    authorName: 'Luiza Silva',
    authorAvatar: 'https://i.pravatar.cc/150?u=user-3',
    classTags: ['Infantil 3'],
    text: 'Dia de leitura no jardim! Aproveitamos o sol para mergulhar no mundo mágico dos livros. 📚☀️',
    images: [],
    timestamp: '2025-11-09T11:00:00Z',
  },
];