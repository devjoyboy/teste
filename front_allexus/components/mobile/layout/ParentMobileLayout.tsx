import React, { useState } from 'react';
import { useAuth } from '../../../hooks/useAuth';
import { MOCK_STUDENTS } from '../../../lib/mockData';
import { LogoutIcon, IconProps } from '../../icons';
import { ParentHomePage, ParentGradesPage, ParentSchedulePage, ParentFinancialsPage, ParentCurriculumPage } from '../parent/ParentPages';
import { PARENT_NAV_LINKS } from '../../../constants';
import Header from '../../layout/Header';

type ParentPage = 'home' | 'grades' | 'schedule' | 'financials' | 'curriculum';

const MobileHeader: React.FC = () => {
    const { user, logout } = useAuth();
    const student = MOCK_STUDENTS[0]; 

    if (!user) return null;

    return (
        <header className="sticky top-0 z-10 bg-white shadow-sm p-4 flex items-center justify-between lg:hidden">
            <div className="flex items-center gap-3">
                <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                    <p className="font-bold text-slate-800">{user.name}</p>
                    <p className="text-xs text-slate-500">Responsável de {student.name.split(' ')[0]}</p>
                </div>
            </div>
             <button onClick={logout} className="p-2 text-slate-500 hover:text-red-500">
                <LogoutIcon size={24} />
            </button>
        </header>
    );
}

const BottomNavBar: React.FC<{ activePage: ParentPage, setActivePage: (page: ParentPage) => void }> = ({ activePage, setActivePage }) => {
    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-2px_5px_rgba(0,0,0,0.05)] flex justify-around lg:hidden">
            {PARENT_NAV_LINKS.map(item => {
                const pageId = item.id as ParentPage;
                const isActive = activePage === pageId;
                return (
                    <button
                        key={item.id}
                        onClick={() => setActivePage(pageId)}
                        className={`flex flex-col items-center justify-center w-full py-2 text-xs transition-colors ${isActive ? 'text-primary-600' : 'text-slate-500 hover:text-primary-500'}`}
                    >
                        <item.icon size={24} variant={isActive ? 'Bold' : 'Outline'} />
                        <span className="mt-1">{item.label}</span>
                    </button>
                )
            })}
        </nav>
    );
};

const ParentDesktopSidebar: React.FC<{ activePage: ParentPage, setActivePage: (page: ParentPage) => void }> = ({ activePage, setActivePage }) => {
    const { logout } = useAuth();
    return (
        <aside className="w-60 flex-shrink-0 bg-white border-r border-slate-200 flex flex-col">
            <div className="h-16 flex items-center justify-center border-b border-slate-200">
                <h1 className="text-2xl font-bold text-primary-600">Portal Allexus</h1>
            </div>
            <div className="flex-1 flex flex-col justify-between">
                <nav className="px-4 py-6 space-y-2">
                    {PARENT_NAV_LINKS.map((link) => {
                        const pageId = link.id as ParentPage;
                        const isActive = activePage === pageId;
                        return (
                            <a
                                key={link.id}
                                href="#"
                                onClick={(e) => { e.preventDefault(); setActivePage(pageId); }}
                                className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 group ${isActive ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
                            >
                                <link.icon size={20} className={`mr-3 transition-colors duration-200 ${isActive ? 'text-primary-700' : 'text-slate-600 group-hover:text-slate-900'}`} />
                                <span className={isActive ? 'font-semibold' : ''}>{link.label}</span>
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


const ParentLayout: React.FC = () => {
    const [activePage, setActivePage] = useState<ParentPage>('home');

    const renderPage = () => {
        switch (activePage) {
            case 'home': return <ParentHomePage />;
            case 'grades': return <ParentGradesPage />;
            case 'schedule': return <ParentSchedulePage />;
            case 'financials': return <ParentFinancialsPage />;
            case 'curriculum': return <ParentCurriculumPage />;
            default: return <ParentHomePage />;
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 font-sans">
            {/* Desktop Layout */}
            <div className="hidden lg:flex h-screen">
                <ParentDesktopSidebar activePage={activePage} setActivePage={setActivePage} />
                <div className="flex-1 flex flex-col overflow-hidden">
                    <Header />
                    <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50 p-8">
                        {renderPage()}
                    </main>
                </div>
            </div>

            {/* Mobile Layout */}
            <div className="lg:hidden">
                <MobileHeader />
                <main className="p-4 pb-20">
                    {renderPage()}
                </main>
                <BottomNavBar activePage={activePage} setActivePage={setActivePage} />
            </div>
        </div>
    );
};

export default ParentLayout;