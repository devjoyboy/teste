
import React, { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import { Page, Role } from './types';

// Layouts
import DashboardLayout from './components/layout/DashboardLayout';
import TeacherLayout from './components/mobile/layout/TeacherMobileLayout';
import ParentLayout from './components/mobile/layout/ParentMobileLayout';

// Pages
import LoginPage from './components/pages/LoginPage';
import DashboardPage from './components/pages/DashboardPage';
import TenantsPage from './components/pages/TenantsPage';
import StudentsPage from './components/pages/StudentsPage';
import ClassesPage from './components/pages/ClassesPage';
import FinancialsPage from './components/pages/FinancialsPage';
import SettingsPage from './components/pages/SettingsPage';
import TeachersPage from './components/pages/TeachersPage';
import SubjectsPage from './components/pages/SubjectsPage';
import CommunicationsPage from './components/pages/CommunicationsPage';
import ProfilePage from './components/pages/ProfilePage';
import PlansPage from './components/pages/PlansPage';

const AdminRouter: React.FC = () => {
    const [activePage, setActivePage] = useState<Page>('dashboard');

    const renderActivePage = () => {
        switch (activePage) {
            case 'dashboard': return <DashboardPage />;
            case 'tenants': return <TenantsPage />;
            case 'plans': return <PlansPage />;
            case 'teachers': return <TeachersPage />;
            case 'students': return <StudentsPage />;
            case 'classes': return <ClassesPage />;
            case 'subjects': return <SubjectsPage />;
            case 'communications': return <CommunicationsPage />;
            case 'financials': return <FinancialsPage />;
            case 'profile': return <ProfilePage />;
            case 'settings': return <SettingsPage />;
            default: return <DashboardPage />;
        }
    };

    return (
        <DashboardLayout activePage={activePage} setActivePage={setActivePage}>
            {renderActivePage()}
        </DashboardLayout>
    );
}

const App: React.FC = () => {
    const { user, isLoading } = useAuth();

    // While AuthProvider is checking for a persisted session, show a loader
    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-screen bg-slate-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    if (!user) {
        return <LoginPage />;
    }

    switch (user.role) {
        case Role.ADMIN:
        case Role.SUPER_ADMIN:
            return <AdminRouter />;
        case Role.TEACHER:
            return <TeacherLayout />;
        case Role.PARENT:
            return <ParentLayout />;
        default:
            return <LoginPage />;
    }
};

export default App;