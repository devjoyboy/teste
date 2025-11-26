// FIX: Import React to resolve namespace issues for React types like React.FC.
import React from 'react';

export enum Role {
  SUPER_ADMIN = 'super_admin',
  ADMIN = 'admin',
  TEACHER = 'teacher',
  PARENT = 'parent',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl: string;
  tenantId?: string;
  phone?: string;
  birthDate?: string; // YYYY-MM-DD
  address?: string;
  password?: string; // For password validation
}

export interface Tenant {
  id:string;
  name: string;
  cnpj: string;
  address: string;
  phone: string;
  levels: string[];
  shifts: string[];
  initialFee: number;
  email: string;
  username: string;
  password?: string;
  status: 'active' | 'inactive';
  createdAt: string;
  plan: 'Gratuito' | 'Premium' | 'Trial';
  lastAccess: string;
}

export interface Responsible {
    id: string;
    relationship: string;
    name: string;
    cpf: string;
    phone: string;
    address: string;
    profession: string;
}

export interface Student {
  id: string;
  name: string;
  cpf: string;
  birthDate: string; // YYYY-MM-DD
  gender: 'Masculino' | 'Feminino';
  bloodType: string;
  observations: string;
  avatarUrl: string;
  schoolHistory?: File | string;
  educationCategory: 'Infantil' | 'Fundamental I';
  shift: 'Manhã' | 'Tarde' | 'Noite';
  classId: string;
  responsibles: Responsible[];
  paymentDueDate: number; // Day of the month
  status?: 'ok' | 'pending';
}

export interface Class {
  id: string;
  name: string;
  year: number;
  period: 'Manhã' | 'Tarde';
  category: 'Infantil' | 'Fundamental I';
  teacherId?: string; // Teacher might not be assigned yet
  studentCount?: number;
}

export interface Installment {
  id: string;
  studentId: string;
  studentName: string;
  cpf: string;
  shift: 'Manhã' | 'Tarde';
  className: string;
  dueDate: string; // YYYY-MM-DD
  status: 'Pago' | 'Pendente' | 'Em Atraso';
  month?: string;
  baseValue?: number;
  discount?: number;
  fees?: number;
  totalValue?: number;
}


export interface Subject {
  id: string;
  name: string;
  imageUrl: string;
  isExtracurricular: boolean;
  value: number | null;
  units?: {
    unit: number;
    startMonth: number;
    startDay: number;
  }[];
}

export interface Teacher {
  id: string;
  name: string;
  cpf: string;
  birthDate: string; // YYYY-MM-DD
  gender: 'Masculino' | 'Feminino';
  email: string;
  phone: string;
  educationLevel: string;
  fieldOfStudy: string;
  subjects: Pick<Subject, 'id' | 'name'>[];
  username: string;
  password?: string; // Should be handled securely
  avatarUrl: string;
  classes?: { id: string; name: string }[];
}

export interface Grade {
    subjectId: string;
    subjectName: string;
    units: {
        unit: number;
        grade: number | null;
        attachment?: string;
    }[];
}

export interface AttendanceRecord {
    subjectId: string;
    subjectName: string;
    bimesters: {
        bimester: number;
        absences: number;
        frequency: number;
    }[];
}

export interface Communication {
  id: string;
  senderName: string;
  senderAvatar: string;
  senderInfo: string;
  title: string;
  message: string;
  date: string; // YYYY-MM-DD
  target: 'Geral' | 'Pais e Responsáveis' | 'Professores';
}

export interface SchoolProfile {
    name: string;
    cnpj: string;
    address: string;
    phone1: string;
    phone2: string;
    logoUrl: string;
}

export interface SchoolSettings {
    educationLevels: string[];
    shifts: string[];
    initialFee: number;
    loginEmail: string;
    loginUser: string;
}

// FIX: Added CalendarEvent type to resolve compilation errors.
export interface CalendarEvent {
  id: string;
  date: string; // YYYY-MM-DD
  type: 'Reunião' | 'Aniversário' | 'Passeio Escolar' | 'Outros';
  title: string;
  description?: string;
  color: string; // e.g., 'bg-purple-500'
  icon: React.FC<any>; // Using any to avoid circular dependency issues with IconProps
}

export interface FeedPost {
  id: string;
  authorName: string;
  authorAvatar: string;
  classTags: string[]; // e.g., ['Infantil 4']
  text: string;
  images?: string[];
  timestamp: string;
}


export type Page = 'dashboard' | 'tenants' | 'plans' | 'teachers' | 'students' | 'classes' | 'subjects' | 'communications' | 'financials' | 'profile' | 'settings';