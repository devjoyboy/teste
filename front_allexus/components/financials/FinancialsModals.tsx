import React, { useState } from 'react';
import { Installment } from '../../types';
import { MOCK_INSTALLMENTS } from '../../lib/mockData';
import Button from '../ui/Button';
import { CloseIcon } from '../icons';
import Pagination from '../ui/Pagination';

// Modal 1: Register Payment
export const RegisterPaymentModal: React.FC<{ isOpen: boolean; onClose: () => void, installments: Installment[] }> = ({ isOpen, onClose, installments }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={onClose}>
            <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl mx-4 transform transition-all flex flex-col max-h-[90vh]" onClick={e => e.stopPropagation()}>
                <header className="flex justify-between items-center p-6 border-b border-slate-200">
                    <h3 className="text-lg font-bold text-slate-800">Registrar Pagamento</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-700"><CloseIcon size={24} variant="Bold" /></button>
                </header>
                <main className="p-6 flex-1 overflow-y-auto">
                    <table className="min-w-full">
                        <thead className="border-b border-slate-300">
                            <tr>
                                <th className="w-10"><input type="checkbox" className="h-4 w-4 rounded border-slate-400 text-primary-600 focus:ring-primary-500" /></th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Nome</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">CPF</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Próx. Vencimento</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {installments.slice(0, 2).map(inst => (
                                <tr key={inst.id} className="border-b border-slate-200">
                                    <td><input type="checkbox" className="h-4 w-4 rounded border-slate-400 text-primary-600 focus:ring-primary-500" /></td>
                                    <td className="px-4 py-3 text-sm font-medium text-slate-800">{inst.studentName}</td>
                                    <td className="px-4 py-3 text-sm text-slate-600">{inst.cpf}</td>
                                    <td className="px-4 py-3 text-sm text-slate-600">{new Date(inst.dueDate).toLocaleDateString('pt-BR')}</td>
                                    <td className="px-4 py-3 text-sm"><span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${inst.status === 'Pago' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{inst.status}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </main>
            </div>
        </div>
    );
};

// Modal 2: List of Installments
export const InstallmentsListModal: React.FC<{ isOpen: boolean; onClose: () => void, studentId: string | null; onEditInstallment: (inst: Installment) => void }> = ({ isOpen, onClose, studentId, onEditInstallment }) => {
    if (!isOpen || !studentId) return null;
    const studentInstallments = MOCK_INSTALLMENTS.filter(i => i.studentId === studentId); // This is a mock; real app would fetch
    const studentName = studentInstallments[0]?.studentName;

    const getStatusClass = (status: Installment['status']) => ({
        'Pago': 'bg-green-100 text-green-800',
        'Pendente': 'bg-yellow-100 text-yellow-800',
        'Em Atraso': 'bg-red-100 text-red-800',
    }[status]);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={onClose}>
            <div className="bg-white rounded-xl shadow-xl w-full max-w-3xl mx-4 transform transition-all flex flex-col max-h-[90vh]" onClick={e => e.stopPropagation()}>
                 <header className="flex justify-between items-center p-6 border-b border-slate-200">
                    <div>
                        <h3 className="text-lg font-bold text-slate-800">Lista de Mensalidades</h3>
                        <p className="text-sm text-slate-500">{studentName}</p>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-700"><CloseIcon size={24} variant="Bold" /></button>
                </header>
                 <main className="p-6 flex-1 overflow-y-auto">
                     <table className="min-w-full">
                        <thead className="border-b border-slate-300">
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Nome</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">CPF</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Vencimento</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {studentInstallments.map(inst => (
                                <tr key={inst.id} className="border-b border-slate-200 hover:bg-slate-50 cursor-pointer" onClick={() => onEditInstallment(inst)}>
                                    <td className="px-4 py-3 text-sm font-medium text-slate-800">{inst.studentName}</td>
                                    <td className="px-4 py-3 text-sm text-slate-600">{inst.cpf}</td>
                                    <td className="px-4 py-3 text-sm text-slate-600">{new Date(inst.dueDate).toLocaleDateString('pt-BR')}</td>
                                    <td className="px-4 py-3 text-sm"><span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${getStatusClass(inst.status)}`}>{inst.status}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="mt-4"><Pagination currentPage={1} totalItems={7} itemsPerPage={12} onPageChange={() => {}}/></div>
                 </main>
            </div>
        </div>
    );
};

// Modal 3: Edit Installment Details
export const InstallmentDetailsModal: React.FC<{ isOpen: boolean; onClose: () => void; installment: Installment | null; onSave: (data: Installment) => void }> = ({ isOpen, onClose, installment, onSave }) => {
    if (!isOpen || !installment) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={onClose}>
            <div className="bg-white rounded-xl shadow-xl w-full max-w-lg mx-4 transform transition-all flex flex-col" onClick={e => e.stopPropagation()}>
                <header className="flex justify-between items-center p-6 border-b border-slate-200">
                    <h3 className="text-lg font-bold text-slate-800">Mensalidade - Junho de 2025</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-700"><CloseIcon size={24} variant="Bold" /></button>
                </header>
                <main className="p-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-2 border rounded-md bg-slate-50"><p className="text-sm text-slate-600">{installment.studentName}</p></div>
                        <div className="p-2 border rounded-md bg-slate-50"><p className="text-sm text-slate-600">{installment.cpf}</p></div>
                        <div className="col-span-2 p-2 border rounded-md bg-slate-50"><p className="text-sm text-slate-600">{installment.className}</p></div>
                    </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="p-2 border rounded-md bg-slate-50"><p className="text-sm text-slate-600">Mensalidade <span className="font-semibold">R$ 150,00</span></p></div>
                        <div className="p-2 border rounded-md bg-slate-50"><p className="text-sm text-slate-600">Desconto <span className="font-semibold">R$ 50,00</span></p></div>
                        <div className="p-2 border rounded-md bg-slate-50"><p className="text-sm text-slate-600">Juros <span className="font-semibold">R$ 50,00</span></p></div>
                        <div className="p-2 border rounded-md bg-slate-50"><p className="text-sm text-slate-600">Total <span className="font-semibold text-green-600">R$ 250,00</span></p></div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Status do Pagamento</label>
                        <div className="flex gap-2">
                             <label className="flex-1 p-3 border rounded-md cursor-pointer has-[:checked]:bg-primary-50 has-[:checked]:border-primary-500">
                                <input type="radio" name="payment-status" className="mr-2"/> Pago
                            </label>
                             <label className="flex-1 p-3 border rounded-md cursor-pointer has-[:checked]:bg-primary-50 has-[:checked]:border-primary-500">
                                <input type="radio" name="payment-status" className="mr-2"/> Pendente
                            </label>
                        </div>
                    </div>
                </main>
                <footer className="flex justify-end p-4 bg-slate-50 border-t border-slate-200 rounded-b-xl">
                    <Button onClick={onClose}>Salvar</Button>
                </footer>
            </div>
        </div>
    );
};
