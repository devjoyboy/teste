


import React, { useState, useEffect } from 'react';
import { Subject } from '../../types';
import Button from '../ui/Button';
import { CloseIcon } from '../icons';

interface SelectSubjectsModalProps {
  isOpen: boolean;
  onClose: () => void;
  // FIX: Update onSave to return a partial subject type to match the Teacher type.
  onSave: (selected: Pick<Subject, 'id' | 'name'>[]) => void;
  allSubjects: Subject[];
  // FIX: Update selectedSubjects to accept a partial subject type.
  selectedSubjects: Pick<Subject, 'id' | 'name'>[];
}

const SelectSubjectsModal: React.FC<SelectSubjectsModalProps> = ({ isOpen, onClose, onSave, allSubjects, selectedSubjects }) => {
  // FIX: Update state to hold partial subject objects.
  const [currentSelection, setCurrentSelection] = useState<Pick<Subject, 'id' | 'name'>[]>([]);

  useEffect(() => {
    if (isOpen) {
      setCurrentSelection(selectedSubjects);
    }
  }, [isOpen, selectedSubjects]);

  // FIX: Update toggling logic to add/remove partial subject objects.
  const handleToggleSubject = (subject: Subject) => {
    setCurrentSelection(prev =>
      prev.some(s => s.id === subject.id)
        ? prev.filter(s => s.id !== subject.id)
        : [...prev, { id: subject.id, name: subject.name }]
    );
  };
  
  const handleSave = () => {
    onSave(currentSelection);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={onClose}>
      <div
        className="bg-white rounded-xl shadow-xl w-full max-w-md mx-4 transform transition-all flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-6 border-b border-slate-200">
          <h3 className="text-lg font-bold text-slate-800">Matéria(s) que leciona</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700">
            <CloseIcon size={20} variant="Bold" />
          </button>
        </div>

        <div className="p-6 space-y-4 flex-1 overflow-y-auto max-h-80">
          {allSubjects.map(subject => {
            const isSelected = currentSelection.some(s => s.id === subject.id);
            return (
              <label key={subject.id} className={`flex items-center p-3 rounded-lg border transition-colors cursor-pointer ${isSelected ? 'bg-primary-50 border-primary-300' : 'bg-white border-slate-300 hover:bg-slate-50'}`}>
                <div className="w-10 h-10 bg-slate-200 rounded-md mr-4"></div>
                <span className={`flex-1 text-sm font-medium ${isSelected ? 'text-primary-800' : 'text-slate-700'}`}>{subject.name}</span>
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => handleToggleSubject(subject)}
                  className="h-5 w-5 rounded border-slate-400 text-primary-600 focus:ring-primary-500"
                />
              </label>
            );
          })}
        </div>
        
        <div className="flex justify-end p-6 bg-slate-50 border-t border-slate-200 rounded-b-xl">
          <Button onClick={handleSave}>Salvar</Button>
        </div>
      </div>
    </div>
  );
};

export default SelectSubjectsModal;