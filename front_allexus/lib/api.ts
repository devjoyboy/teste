import { User, Role, Tenant, Student, Class, Installment, Subject, Teacher, Communication, Grade, AttendanceRecord, SchoolProfile, SchoolSettings } from '../types';
import {
    MOCK_USERS, MOCK_TENANTS, MOCK_STUDENTS, MOCK_CLASSES_DETAILED, MOCK_INSTALLMENTS,
    MOCK_SUBJECTS, MOCK_TEACHERS, MOCK_COMMUNICATIONS, MOCK_GRADES, MOCK_ATTENDANCE,
    MOCK_SCHOOL_PROFILE, MOCK_SCHOOL_SETTINGS, MOCK_SUPER_ADMIN_STATS
} from './mockData';

// --- Configuração da API ---
const API_URL = 'http://localhost:3000';

const apiDelay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const getAuthHeaders = () => {
    const token = localStorage.getItem('authToken');
    return {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : '',
    };
};

// --- Auth ---
export const apiLogin = async (email: string, password?: string): Promise<User> => {
    console.log(`API: Tentando login para ${email}`);

    const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
        throw new Error("Credenciais inválidas.");
    }

    const data = await response.json();
    localStorage.setItem('authToken', data.access_token);
    return data.user;
};

export const apiUpdateProfile = async (profileData: User): Promise<User> => {
    // TODO: Implementar endpoint de update profile no backend
    return profileData;
};

// --- Dashboard ---
export const getSuperAdminDashboardStats = async () => {
    return MOCK_SUPER_ADMIN_STATS;
};

// --- Tenants (Super Admin) ---
export const getTenants = async (): Promise<Tenant[]> => {
    return [...MOCK_TENANTS];
};

export const createTenant = async (tenantData: Omit<Tenant, 'id' | 'createdAt' | 'plan' | 'lastAccess'>): Promise<Tenant> => {
    const newTenant: Tenant = {
        ...tenantData,
        id: `tenant-${Date.now()}`,
        createdAt: new Date().toISOString().split('T')[0],
        plan: 'Trial',
        lastAccess: new Date().toISOString(),
    };
    MOCK_TENANTS.unshift(newTenant);
    return newTenant;
};

export const updateTenant = async (tenantData: Tenant): Promise<Tenant> => {
    return tenantData;
};

export const deleteTenant = async (tenantId: string): Promise<void> => {
};

// --- Students (Admin) ---
export const getStudents = async (): Promise<Student[]> => {
    const response = await fetch(`${API_URL}/students`, {
        headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error('Falha ao buscar alunos');
    return response.json();
};

export const createStudent = async (studentData: Omit<Student, 'id' | 'avatarUrl' | 'status'>): Promise<Student> => {
    const response = await fetch(`${API_URL}/students`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(studentData),
    });
    if (!response.ok) throw new Error('Falha ao criar aluno');
    return response.json();
};

export const updateStudent = async (studentData: Student): Promise<Student> => {
    console.log("API: Atualizando aluno...", studentData);
    await apiDelay(500);
    const index = MOCK_STUDENTS.findIndex(s => s.id === studentData.id);
    if (index !== -1) {
        MOCK_STUDENTS[index] = studentData;
    }
    return studentData;
};

export const deleteStudent = async (studentId: string): Promise<void> => {
    console.log("API: Deletando aluno...", studentId);
    await apiDelay(500);
    const index = MOCK_STUDENTS.findIndex(s => s.id === studentId);
    if (index !== -1) {
        MOCK_STUDENTS.splice(index, 1);
    }
};

// --- Teachers ---
export const getTeachers = async (): Promise<Teacher[]> => {
    const response = await fetch(`${API_URL}/teachers`, {
        headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error('Falha ao buscar professores');
    return response.json();
};

export const createTeacher = async (teacherData: Omit<Teacher, 'id' | 'avatarUrl'>): Promise<Teacher> => {
    const response = await fetch(`${API_URL}/teachers`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(teacherData),
    });
    if (!response.ok) throw new Error('Falha ao criar professor');
    return response.json();
};

export const updateTeacher = async (teacherData: Teacher): Promise<Teacher> => {
    // TODO: Implementar update
    return teacherData;
};

export const deleteTeacher = async (teacherId: string): Promise<void> => {
    // TODO: Implementar delete
};

// --- Classes ---
export const getClasses = async (): Promise<Class[]> => {
    const response = await fetch(`${API_URL}/classes`, {
        headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error('Falha ao buscar turmas');
    return response.json();
};

export const createClass = async (classData: Omit<Class, 'id'>): Promise<Class> => {
    const response = await fetch(`${API_URL}/classes`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(classData),
    });
    if (!response.ok) throw new Error('Falha ao criar turma');
    return response.json();
};

export const updateClass = async (classData: Class): Promise<Class> => {
    // TODO: Implementar update
    return classData;
};

export const deleteClass = async (classId: string): Promise<void> => {
    // TODO: Implementar delete
};

// --- Subjects ---
export const getSubjects = async (): Promise<Subject[]> => {
    console.log("API: Buscando matérias...");
    await apiDelay(600);
    return [...MOCK_SUBJECTS];
};

export const createSubject = async (subjectData: Omit<Subject, 'id'>): Promise<Subject> => {
    console.log("API: Criando matéria...", subjectData);
    await apiDelay(500);
    const newSubject: Subject = { ...subjectData, id: `sub-${Date.now()}` };
    MOCK_SUBJECTS.unshift(newSubject);
    return newSubject;
};

export const updateSubject = async (subjectData: Subject): Promise<Subject> => {
    console.log("API: Atualizando matéria...", subjectData);
    await apiDelay(500);
    const index = MOCK_SUBJECTS.findIndex(s => s.id === subjectData.id);
    if (index !== -1) {
        MOCK_SUBJECTS[index] = subjectData;
    }
    return subjectData;
};

export const deleteSubject = async (subjectId: string): Promise<void> => {
    console.log("API: Deletando matéria...", subjectId);
    await apiDelay(500);
    const index = MOCK_SUBJECTS.findIndex(s => s.id === subjectId);
    if (index !== -1) {
        MOCK_SUBJECTS.splice(index, 1);
    }
};

// --- Financials ---
export const getInstallments = async (): Promise<Installment[]> => {
    console.log("API: Buscando financeiro...");
    await apiDelay(900);
    return [...MOCK_INSTALLMENTS];
};

// --- Communications ---
export const getCommunications = async (): Promise<Communication[]> => {
    console.log("API: Buscando comunicados...");
    await apiDelay(700);
    return [...MOCK_COMMUNICATIONS];
};

export const createCommunication = async (commData: Omit<Communication, 'id' | 'senderName' | 'senderAvatar' | 'senderInfo' | 'date'>): Promise<Communication> => {
    console.log("API: Criando comunicado...", commData);
    await apiDelay(500);
    const newComm: Communication = {
        ...commData,
        id: `comm-${Date.now()}`,
        senderName: 'Jardim Aprendizado', // Should come from logged-in user context
        senderAvatar: '/school-logo.png',
        senderInfo: 'Admin',
        date: new Date().toISOString().split('T')[0],
    };
    MOCK_COMMUNICATIONS.unshift(newComm);
    return newComm;
};

export const updateCommunication = async (commData: Communication): Promise<Communication> => {
    console.log("API: Atualizando comunicado...", commData);
    await apiDelay(500);
    const index = MOCK_COMMUNICATIONS.findIndex(c => c.id === commData.id);
    if (index !== -1) {
        MOCK_COMMUNICATIONS[index] = commData;
    }
    return commData;
};

export const deleteCommunication = async (commId: string): Promise<void> => {
    console.log("API: Deletando comunicado...", commId);
    await apiDelay(500);
    const index = MOCK_COMMUNICATIONS.findIndex(c => c.id === commId);
    if (index !== -1) {
        MOCK_COMMUNICATIONS.splice(index, 1);
    }
};

// --- Settings ---
export const getAdminSettings = async (): Promise<SchoolSettings> => {
    console.log("API: Buscando configurações da escola...");
    await apiDelay(400);
    return MOCK_SCHOOL_SETTINGS;
};

export const updateAdminSettings = async (settings: SchoolSettings): Promise<SchoolSettings> => {
    console.log("API: Atualizando configurações da escola...", settings);
    await apiDelay(500);
    // In-memory update
    Object.assign(MOCK_SCHOOL_SETTINGS, settings);
    return MOCK_SCHOOL_SETTINGS;
};
