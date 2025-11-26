
import React, { useState } from 'react';
import { Class } from '../../types';
import Button from '../ui/Button';
import { CloseIcon } from '../icons';

interface SelectClassModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (classId: string) => void;
  classes: Class[];
}

const SelectClassModal: React.FC<SelectClassModalProps> = ({ isOpen, onClose, onSave, classes }) => {
  const [selectedClassId, setSelectedClassId] = useState<string | null>(null);

  const handleSave = () => {
    if (selectedClassId) {
      onSave(selectedClassId);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md mx-4 transform transition-all flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center p-6 border-b border-slate-200">
          <h3 className="text-lg font-bold text-slate-800">Selecionar Turma</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700"><CloseIcon size={20} variant="Bold" /></button>
        </div>

        <div className="p-6 flex-1 overflow-y-auto max-h-80">
          <div className="flex justify-between items-center mb-4 text-sm font-medium text-slate-500 px-3">
              <span>Turma</span>
              <span>Qtd. de Alunos</span>
          </div>
          <div className="space-y-2">
            {classes.map(c => (
              <label key={c.id} className={`flex items-center justify-between p-3 rounded-lg border transition-colors cursor-pointer ${selectedClassId === c.id ? 'bg-primary-50 border-primary-300' : 'bg-white border-slate-300 hover:bg-slate-50'}`}>
                <span className={`font-medium ${selectedClassId === c.id ? 'text-primary-800' : 'text-slate-700'}`}>{c.name}</span>
                <div className="flex items-center space-x-4">
                  <span className="text-slate-500">{c.studentCount} alunos</span>
                  <input
                    type="radio"
                    name="class-selection"
                    checked={selectedClassId === c.id}
                    onChange={() => setSelectedClassId(c.id)}
                    className="h-5 w-5 text-primary-600 focus:ring-primary-500 border-slate-400"
                  />
                </div>
              </label>
            ))}
          </div>
        </div>
        
        <div className="flex justify-end p-6 bg-slate-50 border-t border-slate-200 rounded-b-xl">
          <Button onClick={handleSave}>Salvar</Button>
        </div>
      </div>
    </div>
  );
};

export default SelectClassModal;