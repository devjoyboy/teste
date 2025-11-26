import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Role } from '../../types';
import SuperAdminSettings from '../settings/SuperAdminSettings';
import AdminSettings from '../settings/AdminSettings';

const SettingsPage: React.FC = () => {
  const { user } = useAuth();
  
  if (!user) {
    // This case is handled in App.tsx, but as a fallback
    return null;
  }

  switch(user.role) {
    case Role.SUPER_ADMIN:
        return <SuperAdminSettings />;
    case Role.ADMIN:
        return <AdminSettings />;
    default:
        return (
            <div className="text-center p-8">
                <h2 className="text-2xl font-bold text-slate-800">Configurações</h2>
                <p className="mt-4 text-slate-600">Nenhuma configuração disponível para o seu perfil.</p>
            </div>
        );
  }
};

export default SettingsPage;