
import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { NAV_LINKS } from '../../constants';
import { Page } from '../../types';
import { LogoutIcon } from '../icons';

interface SidebarProps {
    activePage: Page;
    setActivePage: (page: Page) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage }) => {
  const { user, logout } = useAuth();

  const filteredNavLinks = NAV_LINKS.filter(link => user && link.roles.includes(user.role));

  return (
    <aside className="w-60 flex-shrink-0 bg-white border-r border-slate-200 flex flex-col">
      <div className="h-16 flex items-center justify-center border-b border-slate-200">
        <h1 className="text-2xl font-bold text-primary-600">Allexus</h1>
      </div>
      <div className="flex-1 flex flex-col justify-between">
        <nav className="px-4 py-6 space-y-2">
          {filteredNavLinks.map((link) => {
            const isActive = activePage === link.id;
            return (
              <a
                key={link.id}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  // FIX: Cast link.id to Page type to match setActivePage's expected argument type.
                  setActivePage(link.id as Page);
                }}
                className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 group ${
                  isActive ? 'bg-primary-50' : 'hover:bg-slate-100'
                }`}
              >
                <link.icon
                  size={20}
                  className={`mr-3 transition-colors duration-200 ${
                    isActive
                      ? 'text-primary-700'
                      : 'text-slate-600 group-hover:text-slate-900'
                  }`}
                />
                <span
                  className={`transition-colors duration-200 ${
                    isActive
                      ? 'text-primary-700'
                      : 'text-slate-600 group-hover:text-slate-900'
                  }`}
                >
                  {link.label}
                </span>
              </a>
            );
          })}
        </nav>
        <div className="px-4 py-4 border-t border-slate-200">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                logout();
              }}
              className="flex items-center px-4 py-2.5 text-sm font-medium rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors duration-200 group"
            >
              <LogoutIcon size={20} className="mr-3 text-slate-600 group-hover:text-slate-900" />
              <span className="text-slate-600 group-hover:text-slate-900">Sair</span>
            </a>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;