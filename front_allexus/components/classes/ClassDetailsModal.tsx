import React, { useState } from 'react';
// FIX: Removed MOCK_TEACHERS and MOCK_SUBJECTS from this import. They are not exported from types.ts and were unused.
import { Class } from '../../types';
import { CloseIcon, UsersIcon, CurriculumIcon, CalendarDaysIcon, ChevronDownIcon } from '../icons';
import Button from '../ui/Button';

interface ClassDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  classData: Class | null;
}

const AccordionItem: React.FC<{ title: string; children: React.ReactNode; defaultOpen?: boolean }> = ({ title, children, defaultOpen = false }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    return (
        <div className="border border-slate-200 rounded-lg bg-white">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center p-4"
            >
                <span className="font-semibold text-slate-700">{title}</span>
                <ChevronDownIcon size={20} className={`transform transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && <div className="p-4 border-t border-slate-200">{children}</div>}
        </div>
    );
};

const ClassDetailsModal: React.FC<ClassDetailsModalProps> = ({ isOpen, onClose, classData }) => {
  const [activeView, setActiveView] = useState<'main' | 'schedule' | 'curriculum'>('main');

  if (!isOpen || !classData) return null;

  const renderContent = () => {
    switch(activeView) {
        case 'schedule':
            return (
                 <div className="space-y-3">
                    <h4 className="text-lg font-bold text-slate-800 mb-4">Horários</h4>
                    <AccordionItem title="Segunda-Feira" defaultOpen>
                        <p className="text-sm text-slate-600">Conteúdo do horário aqui...</p>
                    </AccordionItem>
                    <AccordionItem title="Terça-Feira">
                        <p className="text-sm text-slate-600">Conteúdo do horário aqui...</p>
                    </AccordionItem>
                    <AccordionItem title="Quarta-Feira">
                        <p className="text-sm text-slate-600">Conteúdo do horário aqui...</p>
                    </AccordionItem>
                </div>
            );
        case 'curriculum':
             return (
                 <div className="space-y-3">
                    <h4 className="text-lg font-bold text-slate-800 mb-4">Grade Curricular</h4>
                    <AccordionItem title="Português" defaultOpen>
                        <p className="text-sm text-slate-600">Conteúdo da grade aqui...</p>
                    </AccordionItem>
                    <AccordionItem title="Matemática">
                        <p className="text-sm text-slate-600">Conteúdo da grade aqui...</p>
                    </AccordionItem>
                    <AccordionItem title="História">
                         <p className="text-sm text-slate-600">Conteúdo da grade aqui...</p>
                    </AccordionItem>
                </div>
            );
        default:
            return null;
    }
  }


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50" onClick={onClose}>
      <div className="bg-slate-50 rounded-xl shadow-xl w-full max-w-sm mx-4 transform transition-all" onClick={e => e.stopPropagation()}>
            <div className="p-6 text-center relative" style={{background: 'url(/noise.png)'}}>
                 <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 hover:text-slate-800">
                    <CloseIcon size={24} variant="Bold" />
                </button>
                <h3 className="text-2xl font-bold text-slate-800 mt-4">{classData.name}</h3>
                <p className="text-sm text-slate-600">{classData.period}</p>
                <p className="text-sm text-slate-500">({classData.studentCount} Alunos)</p>
            </div>
            
            <div className="p-6 space-y-3">
                 <Button onClick={() => alert("Mostrar Alunos")} className="w-full justify-center">
                    <UsersIcon size={20} /> Alunos
                 </Button>
                 <Button variant="secondary" onClick={() => setActiveView('schedule')} className="w-full justify-center">
                    <CalendarDaysIcon size={20} /> Horários
                 </Button>
                 <Button variant="secondary" onClick={() => setActiveView('curriculum')} className="w-full justify-center">
                    <CurriculumIcon size={20} /> Grade Curricular
                 </Button>
            </div>
            {activeView !== 'main' && (
                 <div className="p-6 border-t border-slate-200">
                    {renderContent()}
                    <div className="mt-4 flex justify-end">
                        <Button variant="ghost" onClick={() => setActiveView('main')}>Voltar</Button>
                    </div>
                </div>
            )}
      </div>
    </div>
  );
};

export default ClassDetailsModal;