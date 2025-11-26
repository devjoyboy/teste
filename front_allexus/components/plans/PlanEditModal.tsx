import React, { useState, useEffect } from 'react';
import Button from '../ui/Button';
import { CloseIcon } from '../icons';

interface PlanEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newPrice: number) => void;
  plan: {
      key: string;
      name: string;
      value: number;
  };
}

const PlanEditModal: React.FC<PlanEditModalProps> = ({ isOpen, onClose, onSave, plan }) => {
  const [price, setPrice] = useState(plan.value);

  useEffect(() => {
      setPrice(plan.value);
  }, [plan]);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(price);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-xl w-full max-w-sm mx-4 transform transition-all" onClick={e => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="flex justify-between items-center p-6 border-b border-slate-200">
            <h3 className="text-lg font-bold text-slate-800">Editar Preço - {plan.name}</h3>
            <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700"><CloseIcon size={24} variant="Bold" /></button>
          </div>

          <div className="p-6">
            <label htmlFor="price" className="block text-sm font-medium text-slate-700 mb-2">Novo valor (R$)</label>
            <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">R$</span>
                <input
                    id="price"
                    type="number"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(parseFloat(e.target.value))}
                    className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                    required
                />
            </div>
          </div>
          
          <div className="flex justify-end p-4 bg-slate-50 border-t border-slate-200 rounded-b-xl space-x-2">
            <Button type="button" variant="secondary" onClick={onClose}>Cancelar</Button>
            <Button type="submit">Salvar</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PlanEditModal;