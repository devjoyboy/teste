import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { NAV_LINKS } from '../../constants';
import { Page } from '../../types';
import { LogoutIcon, ChevronDownIcon, NotificationIcon, MenuIcon } from '../icons';

interface DashboardLayoutProps {
  children: React.ReactNode;
  activePage: Page;
  setActivePage: (page: Page) => void;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, activePage, setActivePage }) => {
  const { user, logout } = useAuth();
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!user) return null;

  const filteredNavLinks = NAV_LINKS.filter(link => user && link.roles.includes(user.role));

  const SidebarContent: React.FC<{ onLinkClick?: () => void }> = ({ onLinkClick }) => (
    <>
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
                  setActivePage(link.id as Page);
                  onLinkClick?.();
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
    </>
  );

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-0 z-50 transform lg:hidden transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <aside className="w-60 h-full bg-white flex flex-col">
          <SidebarContent onLinkClick={() => setSidebarOpen(false)} />
        </aside>
      </div>
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Desktop Sidebar */}
      <aside className="w-60 flex-shrink-0 bg-white border-r border-slate-200 flex-col hidden lg:flex">
        <SidebarContent />
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            className="lg:hidden text-slate-500 hover:text-slate-800"
            onClick={() => setSidebarOpen(true)}
            aria-label="Abrir menu"
          >
            <MenuIcon size={24} />
          </button>
          <div className="hidden lg:block"></div> {/* Placeholder for left-aligned content on desktop */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button className="relative p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-700">
              <NotificationIcon size={20} />
              <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
            </button>
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-slate-800">Formando Cidadãos</p>
              <p className="text-xs text-slate-500">Admin</p>
            </div>
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center space-x-2 p-1 rounded-full hover:bg-slate-100 transition-colors"
              >
                <img src={user.avatarUrl} alt={user.name} className="w-9 h-9 rounded-full object-cover" />
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 z-50 border border-slate-200">
                  <div className="px-4 py-3 border-b flex items-center space-x-3">
                    <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{user.name}</p>
                      <p className="text-xs text-slate-500 truncate">{user.email}</p>
                    </div>
                  </div>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      logout();
                    }}
                    className="flex items-center w-full px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                  >
                    <LogoutIcon size={16} className="mr-2" />
                    Sair
                  </a>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;