
import React from 'react';
import { Role, Page } from './types';
import { 
  HomeIcon, 
  BuildingOfficeIcon, 
  UsersIcon, 
  BookOpenIcon, 
  BanknotesIcon, 
  Cog6ToothIcon,
  AcademicCapIcon,
  ClipboardDocumentListIcon,
  MegaphoneIcon,
  CalendarDaysIcon,
  UserCircleIcon,
  TagIcon,
  IconProps,
} from './components/icons';

interface NavLink {
  id: string; // Changed to string to accommodate different page sets
  label: string;
  icon: React.FC<IconProps>;
  roles: Role[];
}

export const NAV_LINKS: NavLink[] = [
  { id: 'dashboard', label: 'Dashboard', icon: HomeIcon, roles: [Role.SUPER_ADMIN, Role.ADMIN, Role.TEACHER, Role.PARENT] },
  { id: 'tenants', label: 'Escolas', icon: BuildingOfficeIcon, roles: [Role.SUPER_ADMIN] },
  { id: 'plans', label: 'Planos', icon: TagIcon, roles: [Role.SUPER_ADMIN] },
  { id: 'teachers', label: 'Professores', icon: AcademicCapIcon, roles: [Role.ADMIN] },
  { id: 'students', label: 'Alunos', icon: UsersIcon, roles: [Role.ADMIN, Role.TEACHER] },
  { id: 'classes', label: 'Turmas', icon: BookOpenIcon, roles: [Role.ADMIN] },
  { id: 'subjects', label: 'Materias', icon: ClipboardDocumentListIcon, roles: [Role.ADMIN, Role.TEACHER] },
  { id: 'communications', label: 'Comunicados', icon: MegaphoneIcon, roles: [Role.ADMIN, Role.TEACHER, Role.PARENT] },
  { id: 'financials', label: 'Financeiro', icon: BanknotesIcon, roles: [Role.ADMIN, Role.PARENT] },
  { id: 'profile', label: 'Perfil', icon: UserCircleIcon, roles: [Role.SUPER_ADMIN, Role.ADMIN, Role.TEACHER, Role.PARENT] },
  { id: 'settings', label: 'Configurações', icon: Cog6ToothIcon, roles: [Role.ADMIN] },
];

// For Teacher Layout
export const TEACHER_NAV_LINKS: NavLink[] = [
  { id: 'feed', label: 'Feed', icon: HomeIcon, roles: [Role.TEACHER] },
  { id: 'schedule', label: 'Horários', icon: CalendarDaysIcon, roles: [Role.TEACHER] },
  { id: 'classes', label: 'Turmas', icon: BookOpenIcon, roles: [Role.TEACHER] },
  { id: 'curriculum', label: 'Matérias', icon: ClipboardDocumentListIcon, roles: [Role.TEACHER] },
];

// For Parent Layout
export const PARENT_NAV_LINKS: NavLink[] = [
    { id: 'home', label: 'Início', icon: HomeIcon, roles: [Role.PARENT] },
    { id: 'grades', label: 'Notas', icon: AcademicCapIcon, roles: [Role.PARENT] },
    { id: 'schedule', label: 'Horários', icon: CalendarDaysIcon, roles: [Role.PARENT] },
    { id: 'financials', label: 'Boletos', icon: BanknotesIcon, roles: [Role.PARENT] },
    { id: 'curriculum', label: 'Matérias', icon: ClipboardDocumentListIcon, roles: [Role.PARENT] },
];
