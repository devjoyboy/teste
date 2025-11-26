import React from 'react';
import Card from '../ui/Card';
import { MOCK_TENANTS } from '../../lib/mockData';
import { Tenant } from '../../types';

const timeSince = (dateString: string) => {
    const date = new Date(dateString);
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " anos";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " meses";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " dias";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " horas";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutos";
    return Math.floor(seconds) + " segundos";
}


const RecentActivity: React.FC = () => {
    const sortedTenants = [...MOCK_TENANTS]
        .filter(t => t.status === 'active')
        .sort((a, b) => new Date(b.lastAccess).getTime() - new Date(a.lastAccess).getTime());

  return (
    <Card.Container>
      <Card.Header>
        <Card.Title>Escolas Ativas Recentes</Card.Title>
      </Card.Header>
      <Card.Content>
        <ul className="space-y-4">
          {sortedTenants.slice(0, 5).map(tenant => (
            <li key={tenant.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full object-cover bg-blue-100 flex items-center justify-center font-bold text-blue-600">
                    {tenant.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-sm text-slate-800">{tenant.name}</p>
                  <p className="text-xs text-slate-500">
                    Último acesso há {timeSince(tenant.lastAccess)}
                  </p>
                </div>
              </div>
              <div className={`text-xs font-bold px-3 py-1 rounded-full ${
                  tenant.plan === 'Premium' ? 'bg-blue-100 text-blue-800' : 
                  tenant.plan === 'Trial' ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-800'
              }`}>
                {tenant.plan}
              </div>
            </li>
          ))}
        </ul>
      </Card.Content>
    </Card.Container>
  );
};

export default RecentActivity;