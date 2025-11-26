
import React, { useState, useEffect } from 'react';
import { Grade, Subject } from '../../types';
import Button from '../ui/Button';
import { CloseIcon, ChevronDownIcon, LinkIcon, TrashIcon, AddIcon } from '../icons';

interface AddGradesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (grades: Grade[]) => void;
  subjects: Subject[];
  grades: Grade[];
}

const AccordionItem: React.FC<{ subject: Subject, children: React.ReactNode }> = ({ subject, children }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border border-slate-200 rounded-lg">
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center p-4 bg-slate-50 hover:bg-slate-100"
            >
                <span className="font-medium text-slate-700">{subject.name}</span>
                <ChevronDownIcon size={20} className={`transform transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && <div className="p-4 border-t border-slate-200">{children}</div>}
        </div>
    );
};

const AddGradesModal: React.FC<AddGradesModalProps> = ({ isOpen, onClose, onSave, subjects, grades: initialGrades }) => {
  const [grades, setGrades] = useState<Record<string, (number | null)[]>>({});

  useEffect(() => {
    if (isOpen) {
      const gradesMap: Record<string, (number | null)[]> = {};
      initialGrades.forEach(g => {
        gradesMap[g.subjectId] = g.units.map(u => u.grade);
      });
      subjects.forEach(s => {
        if (!gradesMap[s.id]) {
            gradesMap[s.id] = [null, null, null, null];
        }
      });
      setGrades(gradesMap);
    }
  }, [isOpen, initialGrades, subjects]);

  const handleGradeChange = (subjectId: string, unitIndex: number, value: string) => {
    const numericValue = value === '' ? null : parseFloat(value);
    setGrades(prev => {
        const newGrades = [...(prev[subjectId] || [null, null, null, null])];
        newGrades[unitIndex] = numericValue;
        return { ...prev, [subjectId]: newGrades };
    });
  };
  
  const handleSaveChanges = () => {
      const newGradesData: Grade[] = Object.entries(grades).map(([subjectId, unitGrades]) => ({
          subjectId,
          subjectName: subjects.find(s => s.id === subjectId)?.name || 'Unknown',
          units: unitGrades.map((grade, index) => ({ unit: index + 1, grade: grade })),
      }));
      onSave(newGradesData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl mx-4 transform transition-all flex flex-col max-h-[90vh]" onClick={e => e.stopPropagation()}>
        <header className="flex justify-between items-center p-6 border-b border-slate-200">
            <h3 className="text-lg font-bold text-slate-800">Adicionar/Editar Notas</h3>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-700"><CloseIcon size={24} variant="Bold" /></button>
        </header>
        <main className="p-6 flex-1 overflow-y-auto space-y-3">
          {subjects.map(subject => (
            <AccordionItem key={subject.id} subject={subject}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['1º Bim.', '2º Bim.', '3º Bim.', '4º Bim.'].map((bim, index) => (
                  <div key={bim}>
                    <label className="block text-sm font-medium text-slate-600 mb-1">{bim}</label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="10"
                      value={grades[subject.id]?.[index] ?? ''}
                      onChange={(e) => handleGradeChange(subject.id, index, e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-md"
                    />
                  </div>
                ))}
              </div>
            </AccordionItem>
          ))}
        </main>
        <footer className="flex justify-end p-4 bg-slate-50 border-t border-slate-200 rounded-b-xl">
          <Button onClick={handleSaveChanges}>Salvar</Button>
        </footer>
      </div>
    </div>
  );
};

export default AddGradesModal;