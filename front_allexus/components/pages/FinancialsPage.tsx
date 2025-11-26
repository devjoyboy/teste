import React, { useState, useMemo, useEffect } from 'react';
import { getInstallments } from '../../lib/api';
import { Installment } from '../../types';
import { SearchIcon, AddIcon, EyeIcon, FilterIcon, RefreshIcon } from '../icons';
import Button from '../ui/Button';
import Pagination from '../ui/Pagination';
import { RegisterPaymentModal, InstallmentsListModal, InstallmentDetailsModal } from '../financials/FinancialsModals';

const ITEMS_PER_PAGE = 7;

const FinancialsPage: React.FC = () => {
    const [installments, setInstallments] = useState<Installment[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    const [modalState, setModalState] = useState({
        register: false,
        list: false,
        details: false,
        delete: false,
    });
    const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
    const [selectedInstallment, setSelectedInstallment] = useState<Installment | null>(null);

    useEffect(() => {
        const fetchInstallments = async () => {
            try {
                setIsLoading(true);
                const data = await getInstallments();
                setInstallments(data);
            } catch (err) {
                setError("Falha ao buscar dados financeiros.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchInstallments();
    }, []);

    const filteredInstallments = useMemo(() => {
        return installments.filter(inst =>
            inst.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            inst.cpf.includes(searchQuery)
        );
    }, [installments, searchQuery]);

    const paginatedInstallments = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredInstallments.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [filteredInstallments, currentPage]);
    
    const handleOpenListModal = (studentId: string) => {
        setSelectedStudentId(studentId);
        setModalState(prev => ({...prev, list: true}));
    };
    
    const handleOpenDetailsModal = (installment: Installment) => {
        setSelectedInstallment(installment);
        setModalState(prev => ({...prev, details: true}));
    }

    const getStatusClass = (status: Installment['status']) => ({
        'Pago': 'bg-green-100 text-green-800',
        'Pendente': 'bg-yellow-100 text-yellow-800',
        'Em Atraso': 'bg-red-100 text-red-800',
    }[status]);

    const renderTableBody = () => {
        if (isLoading) {
            return [...Array(ITEMS_PER_PAGE)].map((_, i) => (
                <tr key={i}><td colSpan={8} className="p-4"><div className="h-8 bg-slate-200 rounded animate-pulse"></div></td></tr>
            ));
        }
        if (error) {
            return <tr><td colSpan={8} className="text-center p-8 text-red-600">{error}</td></tr>;
        }
        if (paginatedInstallments.length === 0) {
            return <tr><td colSpan={8} className="text-center p-8 text-slate-500">Nenhum registro encontrado.</td></tr>;
        }
        return paginatedInstallments.map(inst => (
            <tr key={inst.id} className="hover:bg-slate-50 transition-colors" onDoubleClick={() => handleOpenListModal(inst.studentId)}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-800">{inst.studentId}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">{inst.studentName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{inst.cpf}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{inst.shift}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{inst.className}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{new Date(inst.dueDate).toLocaleDateString('pt-BR', {day: '2-digit', month: 'short', year: 'numeric'})}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm"><span className={`px-2.5 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(inst.status)}`}>{inst.status}</span></td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button onClick={() => handleOpenListModal(inst.studentId)} className="p-2 rounded-full text-slate-500 hover:bg-slate-200 hover:text-slate-800"><EyeIcon size={18}/></button>
                </td>
            </tr>
        ));
    };

    return (
        <div className="flex flex-col h-full">
            <header className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                <h2 className="text-3xl font-bold text-slate-800">Financeiro</h2>
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <div className="relative flex-1 md:flex-initial">
                        <SearchIcon size={20} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        <input
                            type="text"
                            placeholder="Pesquisar..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            className="pl-11 pr-4 py-2.5 w-full md:w-56 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-300 focus:border-primary-500 outline-none transition"
                        />
                    </div>
                    <Button onClick={() => setModalState(prev => ({...prev, register: true}))}>
                        <AddIcon size={20} />
                        Registrar Pagamento
                    </Button>
                </div>
            </header>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 mb-6">
                <div className="flex flex-wrap items-center gap-4">
                    <FilterIcon size={20} className="text-slate-500" />
                    <span className="text-sm font-semibold text-slate-700 mr-2">Filtrar por:</span>
                    <select className="w-full sm:w-auto bg-slate-50 border-slate-200 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300">
                        <option>Inadimplentes</option><option>Pagos</option>
                    </select>
                    <select className="w-full sm:w-auto bg-slate-50 border-slate-200 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300">
                        <option>Ano</option><option>2025</option>
                    </select>
                    <select className="w-full sm:w-auto bg-slate-50 border-slate-200 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300">
                        <option>Mês</option><option>Abril</option>
                    </select>
                    <button className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800">
                        <RefreshIcon size={16} /> Resetar Filtro
                    </button>
                </div>
            </div>
            
            <main className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead className="bg-slate-50">
                            <tr>
                                {['ID', 'Nome', 'CPF', 'Turno', 'Turma', 'Vencimento', 'Status', ''].map(h => (
                                    <th key={h} className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                           {renderTableBody()}
                        </tbody>
                    </table>
                </div>
            </main>
            
            <footer className="pt-6">
                 <Pagination
                    currentPage={currentPage}
                    totalItems={filteredInstallments.length}
                    itemsPerPage={ITEMS_PER_PAGE}
                    onPageChange={setCurrentPage}
                />
            </footer>

            <RegisterPaymentModal 
                isOpen={modalState.register}
                onClose={() => setModalState(prev => ({...prev, register: false}))}
                installments={installments}
            />
            <InstallmentsListModal
                isOpen={modalState.list}
                onClose={() => setModalState(prev => ({...prev, list: false}))}
                studentId={selectedStudentId}
                onEditInstallment={handleOpenDetailsModal}
            />
            <InstallmentDetailsModal
                isOpen={modalState.details}
                onClose={() => setModalState(prev => ({...prev, details: false}))}
                installment={selectedInstallment}
                onSave={() => {}}
            />
        </div>
    );
};

export default FinancialsPage;
