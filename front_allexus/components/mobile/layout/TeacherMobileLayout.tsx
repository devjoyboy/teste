import React, { useState } from 'react';
import { useAuth } from '../../../hooks/useAuth';
import { MOCK_TEACHERS } from '../../../lib/mockData';
import { LogoutIcon, IconProps, NotificationIcon } from '../../icons';
import { TeacherFeedPage, TeacherSchedulePage, TeacherClassesPage, TeacherCurriculumPage } from '../teacher/TeacherPages';
import { TEACHER_NAV_LINKS } from '../../../constants';
import Header from '../../layout/Header';

type TeacherPage = 'feed' | 'schedule' | 'classes' | 'curriculum';

const TeacherMobileHeader: React.FC<{ activePage: TeacherPage, setActivePage: (page: TeacherPage) => void }> = ({ activePage, setActivePage }) => {
    const { user, logout } = useAuth();
    const teacherData = MOCK_TEACHERS.find(t => t.email === user?.email);
    
    if (!user || !teacherData) return null;

    return (
        <div className="bg-slate-50">
            <div className="bg-primary-600 text-white rounded-b-[2.5rem] px-4 pt-6 pb-20 relative shadow-lg z-10 overflow-hidden">
                <div className="absolute -top-8 -left-12 w-32 h-32 bg-white/10 rounded-full"></div>
                <div className="absolute top-5 -right-16 w-28 h-28 bg-white/10 rounded-full"></div>
                
                <div className="flex justify-between items-center relative">
                    <button className="relative p-2 rounded-full text-white">
                        <NotificationIcon size={24} />
                        <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-primary-600"></span>
                    </button>
                    <button onClick={logout} className="p-2 text-white"><LogoutIcon size={24} /></button>
                </div>
                
                <div className="text-center pt-2 relative">
                    <img src={teacherData.avatarUrl} alt={teacherData.name} className="w-20 h-20 rounded-full object-cover mx-auto border-4 border-white/50 shadow-md" />
                    <h2 className="text-xl font-bold mt-2">{teacherData.name}</h2>
                    <p className="text-sm opacity-80">{teacherData.fieldOfStudy}</p>
                </div>
            </div>
            
            <nav className="flex justify-around -mt-16 relative z-20 px-4">
                {TEACHER_NAV_LINKS.map(item => {
                    const pageId = item.id as TeacherPage;
                    const isActive = activePage === pageId;
                    return (
                        <button 
                            key={item.id}
                            onClick={() => setActivePage(pageId)}
                            className={`flex flex-col items-center justify-center w-20 h-20 rounded-2xl shadow-lg transition-all transform hover:-translate-y-1 ${isActive ? 'bg-primary-600 text-white' : 'bg-white text-slate-500'}`}
                        >
                            <item.icon size={28} variant={isActive ? 'Bold' : 'Outline'} />
                            <span className="text-xs mt-1 font-bold">{item.label}</span>
                        </button>
                    )
                })}
            </nav>
        </div>
    );
};

const TeacherDesktopSidebar: React.FC<{ activePage: TeacherPage, setActivePage: (page: TeacherPage) => void }> = ({ activePage, setActivePage }) => {
    const { logout } = useAuth();

    return (
        <aside className="w-60 flex-shrink-0 bg-white border-r border-slate-200 flex flex-col">
            <div className="h-16 flex items-center justify-center border-b border-slate-200">
                <h1 className="text-2xl font-bold text-primary-600">Allexus</h1>
            </div>
            <div className="flex-1 flex flex-col justify-between">
                <nav className="px-4 py-6 space-y-2">
                    {TEACHER_NAV_LINKS.map((link) => {
                        const pageId = link.id as TeacherPage;
                        const isActive = activePage === pageId;
                        return (
                            <a
                                key={link.id}
                                href="#"
                                onClick={(e) => { e.preventDefault(); setActivePage(pageId); }}
                                className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 group ${isActive ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
                            >
                                <link.icon size={20} className={`mr-3 transition-colors duration-200 ${isActive ? 'text-primary-700' : 'text-slate-600 group-hover:text-slate-900'}`} />
                                <span className={`transition-colors duration-200 ${isActive ? 'font-semibold' : ''}`}>{link.label}</span>
                            </a>
                        );
                    })}
                </nav>
                <div className="px-4 py-4 border-t border-slate-200">
                    <a href="#" onClick={(e) => { e.preventDefault(); logout(); }} className="flex items-center px-4 py-2.5 text-sm font-medium rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors duration-200 group">
                        <LogoutIcon size={20} className="mr-3" />
                        <span>Sair</span>
                    </a>
                </div>
            </div>
        </aside>
    );
};


const TeacherLayout: React.FC = () => {
    const [activePage, setActivePage] = useState<TeacherPage>('feed');

    const renderPage = () => {
        switch (activePage) {
            case 'feed': return <TeacherFeedPage />;
            case 'schedule': return <TeacherSchedulePage />;
            case 'classes': return <TeacherClassesPage />;
            case 'curriculum': return <TeacherCurriculumPage />;
            default: return <TeacherFeedPage />;
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 font-sans">
            {/* Desktop Layout */}
            <div className="hidden lg:flex h-screen">
                <TeacherDesktopSidebar activePage={activePage} setActivePage={setActivePage} />
                <div className="flex-1 flex flex-col overflow-hidden">
                    <Header />
                    <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50 p-8">
                        {renderPage()}
                    </main>
                </div>
            </div>

            {/* Mobile Layout */}
            <div className="lg:hidden">
                <div className="sticky top-0 z-20">
                    <TeacherMobileHeader activePage={activePage} setActivePage={setActivePage} />
                </div>
                <main className="p-4">
                    {renderPage()}
                </main>
            </div>
        </div>
    );
};

export default TeacherLayout;