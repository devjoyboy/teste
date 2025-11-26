import React, { useState, useEffect } from 'react';
import { Class } from '../../../types';
import { CloseIcon, ArrowLeftIcon } from '../../icons';
import Button from '../../ui/Button';

interface SelectClassModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (selected: Class[]) => void;
  allClasses: Class[];
  initialSelectedClasses: Class[];
}

const SelectClassModal: React.FC<SelectClassModalProps> = ({ isOpen, onClose, onSave, allClasses, initialSelectedClasses }) => {
  const [currentSelection, setCurrentSelection] = useState<Class[]>([]);

  useEffect(() => {
    if (isOpen) {
      setCurrentSelection(initialSelectedClasses);
    }
  }, [isOpen, initialSelectedClasses]);

  const handleToggleClass = (classItem: Class) => {
    setCurrentSelection(prev =>
      prev.some(c => c.id === classItem.id)
        ? prev.filter(c => c.id !== classItem.id)
        : [...prev, classItem]
    );
  };
  
  const handleSave = () => {
    onSave(currentSelection);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-50 flex flex-col">
        <header className="flex items-center p-4 border-b border-slate-200 bg-white">
            <button onClick={onClose} className="p-2 mr-2"><ArrowLeftIcon size={24} className="text-slate-700" /></button>
            <h3 className="text-lg font-bold text-slate-800">Selecionar Turma</h3>
        </header>

        <main className="flex-1 overflow-y-auto p-4">
            {allClasses.length > 0 ? (
                <div className="space-y-2">
                    {allClasses.map(classItem => {
                        const isSelected = currentSelection.some(c => c.id === classItem.id);
                        return (
                        <label key={classItem.id} className={`flex items-center p-4 rounded-lg border transition-colors cursor-pointer ${isSelected ? 'bg-primary-50 border-primary-300' : 'bg-white border-slate-300 hover:bg-slate-100'}`}>
                            <div className="flex-1">
                                <p className={`font-medium ${isSelected ? 'text-primary-800' : 'text-slate-700'}`}>{classItem.name}</p>
                                <p className="text-sm text-slate-500">{classItem.period} - {classItem.category}</p>
                            </div>
                            <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleToggleClass(classItem)}
                            className="h-5 w-5 rounded border-slate-400 text-primary-600 focus:ring-primary-500"
                            />
                        </label>
                        );
                    })}
                </div>
            ) : (
                <div className="text-center py-16">
                     <h3 className="font-bold text-lg text-slate-700">Ops!</h3>
                     <p className="text-sm text-slate-500 mt-2">Parece que você ainda não foi atribuído a nenhuma turma.</p>
                </div>
            )}
        </main>
        
        <footer className="p-4 bg-white border-t border-slate-200">
          <Button onClick={handleSave} className="w-full">
            Confirmar ({currentSelection.length})
          </Button>
        </footer>
    </div>
  );
};

export default SelectClassModal;