
import React, { useState, useEffect, useMemo } from 'react';
import { Class, Subject, Teacher, Student } from '../../types';
import { MOCK_SUBJECTS, MOCK_TEACHERS, MOCK_STUDENTS } from '../../lib/mockData';
import { CloseIcon, AddIcon, ChevronDownIcon, EyeIcon } from '../icons';
import Button from '../ui/Button';
import Select from '../ui/Select';
import Input from '../ui/Input';
import Pagination from '../ui/Pagination';


interface ClassFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (classData: Omit<Class, 'id' | 'studentCount'>) => void;
  classToEdit: Class | null;
}

const initialFormData: Omit<Class, 'id' | 'studentCount'> = {
  name: '',
  year: new Date().getFullYear() + 1,
  period: 'Manhã',
  category: 'Infantil'
};

const AccordionItem: React.FC<{ title: string; children: React.ReactNode; defaultOpen?: boolean }> = ({ title, children, defaultOpen = false }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    return (
        <div className="border border-slate-200 rounded-lg bg-white">
            <button type="button" onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center p-3">
                <span className="font-medium text-slate-700">{title}</span>
                <ChevronDownIcon size={20} className={`transform transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && <div className="p-4 border-t border-slate-200">{children}</div>}
        </div>
    );
};


// Main Modal Component
const ClassFormModal: React.FC<ClassFormModalProps> = ({ isOpen, onClose, onSave, classToEdit }) => {
  const [formData, setFormData] = useState(initialFormData);
  const [view, setView] = useState<'main' | 'curriculum' | 'schedule' | 'students'>('main');

  useEffect(() => {
    if (classToEdit) {
      setFormData(classToEdit);
    } else {
      setFormData(initialFormData);
    }
  }, [classToEdit, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose(); 
  };
  
  const handleClose = () => {
    setView('main');
    onClose();
  }

  if (!isOpen) return null;

  const renderView = () => {
    switch (view) {
      case 'curriculum':
        return <CurriculumView onBack={() => setView('main')} />;
      case 'schedule':
        return <ScheduleView onBack={() => setView('main')} />;
      case 'students':
        return <AddStudentsView onBack={() => setView('main')} />;
      default:
        return (
            <div className="p-6 space-y-4">
                 <Select label="Ano letivo *" id="year" name="year" value={formData.year} onChange={handleChange}>
                    <option>2026</option>
                    <option>2025</option>
                 </Select>
                 <Select label="Categoria *" id="category" name="category" value={formData.category} onChange={handleChange}>
                    <option>Infantil</option>
                    <option>Fundamental I</option>
                 </Select>
                 <Select label="Turno *" id="period" name="period" value={formData.period} onChange={handleChange}>
                    <option>Manhã</option>
                    <option>Tarde</option>
                 </Select>
                 <Input label="Nome da turma *" id="name" name="name" value={formData.name} onChange={handleChange} />
                 
                 <div className="space-y-2 pt-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Gerenciar</label>
                    <ButtonWithAdd label="Adicionar Grade Curricular" onClick={() => setView('curriculum')} />
                    <ButtonWithAdd label="Adicionar Horários da Turma" onClick={() => setView('schedule')} />
                    <ButtonWithAdd label="Adicionar Alunos à Turma" onClick={() => setView('students')} />
                 </div>
            </div>
        )
    }
  };
  
  const getTitle = () => {
    if (classToEdit) return 'Editar Turma';
    switch (view) {
        case 'curriculum': return 'Adicionar Grade Curricular';
        case 'schedule': return 'Adicionar Horários';
        case 'students': return 'Adicionar Alunos à Turma';
        default: return 'Adicionar Turma';
    }
  }


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50" onClick={handleClose}>
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md mx-4 transform transition-all" onClick={e => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="flex justify-between items-center p-6 border-b border-slate-200">
            <h3 className="text-lg font-bold text-slate-800">{getTitle()}</h3>
            <button type="button" onClick={handleClose} className="text-slate-400 hover:text-slate-700"><CloseIcon size={24} variant="Bold" /></button>
          </div>
          
          <div className="bg-slate-50">{renderView()}</div>
          
          <div className="flex justify-end p-4 bg-white border-t border-slate-200 rounded-b-xl space-x-2">
            {view !== 'main' && <Button type="button" variant="secondary" onClick={() => setView('main')}>Voltar</Button>}
            <Button type={view === 'main' ? 'submit' : 'button'} onClick={view !== 'main' ? () => setView('main') : undefined}>Salvar</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

const ButtonWithAdd: React.FC<{label: string, onClick: () => void}> = ({label, onClick}) => (
    <div className="flex">
        <div className="flex-1 px-3.5 py-2.5 border border-r-0 border-slate-300 rounded-l-lg bg-slate-100 text-sm text-slate-600 truncate">
            {label}
        </div>
        <button type="button" onClick={onClick} className="px-4 bg-primary-600 text-white rounded-r-lg hover:bg-primary-700 flex items-center justify-center"><AddIcon size={20}/></button>
    </div>
);

const CurriculumView: React.FC<{ onBack: () => void }> = ({ onBack }) => (
    <div className="p-6 space-y-2 max-h-96 overflow-y-auto">
        {MOCK_SUBJECTS.slice(0, 7).map(subject => (
            <AccordionItem key={subject.id} title={subject.name}>
                <div className="space-y-2">
                    {['I', 'II', 'III', 'IV'].map(unit => (
                        <ButtonWithAdd key={unit} label={`Unidade ${unit}`} onClick={() => alert(`Adicionar conteúdo para Unidade ${unit}`)} />
                    ))}
                </div>
            </AccordionItem>
        ))}
    </div>
);

const ScheduleView: React.FC<{ onBack: () => void }> = ({ onBack }) => (
    <div className="p-6 space-y-2 max-h-96 overflow-y-auto">
        {['Segunda-Feira', 'Terça-Feira', 'Quarta-Feira', 'Quinta-Feira', 'Sexta-Feira'].map(day => (
            <AccordionItem key={day} title={day}>
                <ButtonWithAdd label="Adicionar Horário" onClick={() => alert(`Adicionar horário para ${day}`)} />
            </AccordionItem>
        ))}
    </div>
);

const AddStudentsView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 5;

    const paginatedStudents = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        return MOCK_STUDENTS.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [currentPage]);


    const toggleStudent = (id: string) => {
        setSelectedStudents(prev => prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]);
    }
    return (
        <div className="p-6 max-h-96 overflow-y-auto">
            <input type="text" placeholder="Nome ou CPF" className="w-full px-3 py-2 border border-slate-300 rounded-md mb-4"/>
            <div className="space-y-2">
                 {paginatedStudents.map(student => (
                     <div key={student.id} className="flex items-center justify-between p-2 border border-slate-200 rounded-lg bg-white">
                         <div>
                             <p className="text-sm font-medium">{student.name}</p>
                             <p className="text-xs text-slate-500">{student.cpf}</p>
                         </div>
                         <input type="checkbox" className="h-5 w-5 rounded border-slate-400 text-primary-600 focus:ring-primary-500" checked={selectedStudents.includes(student.id)} onChange={() => toggleStudent(student.id)}/>
                     </div>
                 ))}
            </div>
            <div className="mt-4">
                 <Pagination 
                    currentPage={currentPage} 
                    totalItems={MOCK_STUDENTS.length} 
                    itemsPerPage={ITEMS_PER_PAGE} 
                    onPageChange={setCurrentPage} />
            </div>
        </div>
    );
}

export default ClassFormModal;