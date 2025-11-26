import React, { useState } from 'react';
import Button from '../ui/Button';
import PlanEditModal from '../plans/PlanEditModal';
import { EditIcon, TickCircleIcon, StarIcon } from '../icons';

type PlanKey = 'monthly' | 'biannual' | 'annual';

const PlansPage: React.FC = () => {
    const [prices, setPrices] = useState({
        monthly: 150.00,
        biannual: 810.00,
        annual: 1440.00,
    });

    const [isModalOpen, setModalOpen] = useState(false);
    const [editingPlan, setEditingPlan] = useState<{ key: PlanKey; name: string; value: number } | null>(null);

    const handleEditClick = (key: PlanKey, name: string, value: number) => {
        setEditingPlan({ key, name, value });
        setModalOpen(true);
    };

    const handleSavePrice = (newPrice: number) => {
        if (editingPlan) {
            setPrices(prev => ({ ...prev, [editingPlan.key]: newPrice }));
        }
        setModalOpen(false);
        setEditingPlan(null);
    };
    
    const formatCurrency = (value: number) => {
        return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }

    const PlanFeature: React.FC<{ children: React.ReactNode }> = ({ children }) => (
        <li className="flex items-start">
            <TickCircleIcon size={18} variant="Bold" className="text-primary-500 mr-3 mt-0.5 flex-shrink-0"/>
            <span className="text-sm text-slate-600">{children}</span>
        </li>
    );

    return (
        <div>
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800">Planos e Preços</h2>
                <p className="mt-3 max-w-2xl mx-auto text-slate-500">
                    Gerencie os valores dos planos para as escolas. A alteração de preço não afetará assinaturas existentes.
                </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
                {/* Freemium Plan */}
                <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 h-full flex flex-col border border-slate-200">
                    <h3 className="text-xl font-bold text-slate-800">Freemium</h3>
                    <p className="text-sm text-slate-500 mt-1">Para escolas que estão começando.</p>
                    <div className="my-8">
                        <span className="text-4xl sm:text-5xl font-extrabold text-slate-800">Grátis</span>
                    </div>
                    <ul className="space-y-4 text-left flex-1">
                        <PlanFeature>Até 25 alunos</PlanFeature>
                        <PlanFeature>Gerenciamento de turmas</PlanFeature>
                        <PlanFeature>Acesso para Professores</PlanFeature>
                        <PlanFeature>Acesso para Responsáveis</PlanFeature>
                        <PlanFeature>Suporte via comunidade</PlanFeature>
                    </ul>
                    <Button variant="secondary" className="w-full mt-8" disabled>Plano Padrão</Button>
                </div>
                
                {/* Premium Anual (Highlighted) */}
                 <div className="relative bg-white rounded-2xl shadow-2xl p-6 md:p-8 transform lg:scale-105 ring-2 ring-primary-500 flex flex-col">
                    <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
                        <div className="flex items-center gap-2 bg-primary-500 text-white px-4 py-1.5 rounded-full text-sm font-semibold">
                           <StarIcon size={16} variant="Bold"/>
                           Mais Popular
                        </div>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800">Premium Anual</h3>
                    <p className="text-sm text-slate-500 mt-1">A solução completa com desconto.</p>
                     <div className="my-8">
                        <span className="text-4xl sm:text-5xl font-extrabold text-slate-800">{formatCurrency(prices.annual / 12)}</span>
                        <span className="text-slate-500 self-end">/mês</span>
                        <p className="text-xs text-slate-500 mt-1">{formatCurrency(prices.annual)} cobrado anualmente (20% de economia)</p>
                    </div>
                    <ul className="space-y-4 text-left flex-1">
                        <PlanFeature><b>Tudo do Freemium, e mais:</b></PlanFeature>
                        <PlanFeature>Alunos ilimitados</PlanFeature>
                        <PlanFeature>Módulo Financeiro completo</PlanFeature>
                        <PlanFeature>Relatórios Avançados</PlanFeature>
                        <PlanFeature>Suporte prioritário 24/7</PlanFeature>
                    </ul>
                     <Button className="w-full mt-8" onClick={() => handleEditClick('annual', 'Anual', prices.annual)}>
                        <EditIcon size={16}/> Editar Valor Anual
                    </Button>
                </div>

                {/* Premium Mensal */}
                <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 h-full flex flex-col border border-slate-200">
                    <h3 className="text-xl font-bold text-slate-800">Premium Mensal</h3>
                    <p className="text-sm text-slate-500 mt-1">Flexibilidade total.</p>
                    <div className="my-8">
                        <span className="text-4xl sm:text-5xl font-extrabold text-slate-800">{formatCurrency(prices.monthly)}</span>
                        <span className="text-slate-500 self-end">/mês</span>
                    </div>
                     <ul className="space-y-4 text-left flex-1">
                        <PlanFeature><b>Tudo do Freemium, e mais:</b></PlanFeature>
                        <PlanFeature>Alunos ilimitados</PlanFeature>
                        <PlanFeature>Módulo Financeiro completo</PlanFeature>
                        <PlanFeature>Relatórios Avançados</PlanFeature>
                        <PlanFeature>Suporte prioritário 24/7</PlanFeature>
                    </ul>
                    <Button variant="secondary" className="w-full mt-8" onClick={() => handleEditClick('monthly', 'Mensal', prices.monthly)}>
                         <EditIcon size={16}/> Editar Valor Mensal
                    </Button>
                </div>
            </div>

            {isModalOpen && editingPlan && (
                <PlanEditModal
                    isOpen={isModalOpen}
                    onClose={() => setModalOpen(false)}
                    onSave={handleSavePrice}
                    plan={editingPlan}
                />
            )}
        </div>
    );
};

export default PlansPage;