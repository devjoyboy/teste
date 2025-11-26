import React from 'react';
import { Tenant } from '../../types';
import { CloseIcon } from '../icons';
import Button from '../ui/Button';

interface TenantDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  tenant: Tenant | null;
}

const DetailItem: React.FC<{ label: string; value?: string | React.ReactNode }> = ({ label, value }) => (
    <div>
        <p className="text-xs text-slate-500">{label}</p>
        <p className="text-sm font-medium text-slate-800">{value || '-'}</p>
    </div>
);

const TenantDetailsModal: React.FC<TenantDetailsModalProps> = ({ isOpen, onClose, tenant }) => {
  if (!isOpen || !tenant) return null;
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div className={`fixed inset-0 z-50 transition-opacity duration-300 ${isOpen ? 'bg-black bg-opacity-60' : 'bg-transparent pointer-events-none'}`} onClick={onClose}>
        <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`} onClick={e => e.stopPropagation()}>
            <div className="flex flex-col h-full">
                <header className="p-6 flex justify-between items-center border-b border-slate-200 flex-shrink-0">
                    <h3 className="text-lg font-bold text-slate-800">Detalhes da Escola</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-700"><CloseIcon size={24} variant="Bold" /></button>
                </header>
                
                <main className="flex-1 overflow-y-auto p-6 bg-slate-50" style={{background: 'url(/noise.png)'}}>
                    <div className="text-center mb-6">
                         <div className="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-4 border-white shadow-lg bg-blue-100 flex items-center justify-center font-bold text-4xl text-blue-600">
                             {tenant.name.charAt(0)}
                         </div>
                        <h2 className="text-xl font-bold text-slate-900">{tenant.name}</h2>
                        <p className="text-sm text-slate-600">{tenant.cnpj}</p>
                    </div>

                    <div className="bg-white p-4 rounded-lg border border-slate-200">
                         <div className="grid grid-cols-2 gap-y-5 gap-x-4">
                            <DetailItem label="Status" value={
                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${tenant.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-800'}`}>
                                    {tenant.status === 'active' ? 'Ativo' : 'Inativo'}
                                </span>
                            } />
                            <DetailItem label="Plano" value={
                                <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                                  tenant.plan === 'Premium' ? 'bg-blue-100 text-blue-800' : 
                                  tenant.plan === 'Trial' ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-800'
                                }`}>
                                  {tenant.plan}
                                </span>
                            } />
                            <div className="col-span-2">
                                <DetailItem label="Endereço" value={tenant.address} />
                            </div>
                            <div className="col-span-2">
                                <DetailItem label="Níveis de Ensino" value={
                                    <div className="flex flex-wrap gap-1 mt-1">
                                    {tenant.levels.map(level => (
                                        <span key={level} className="px-2 py-0.5 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                                        {level}
                                        </span>
                                    ))}
                                    </div>
                                } />
                            </div>
                            <DetailItem label="Data de Criação" value={formatDate(tenant.createdAt)} />
                             <DetailItem label="Último Acesso" value={formatDate(tenant.lastAccess)} />
                         </div>
                    </div>
                </main>

                <footer className="p-6 bg-white border-t border-slate-200 flex-shrink-0 flex items-center justify-center space-x-4">
                    <Button onClick={() => alert('Acessando painel...')}>Acessar Painel</Button>
                    <Button variant="secondary" onClick={() => alert('Editando plano...')}>Editar Plano</Button>
                </footer>
            </div>
        </div>
    </div>
  );
};

export default TenantDetailsModal;