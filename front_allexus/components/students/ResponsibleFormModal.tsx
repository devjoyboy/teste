
import React, { useState } from 'react';
import { Responsible } from '../../types';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { CloseIcon } from '../icons';

interface ResponsibleFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (responsible: Omit<Responsible, 'id'>) => void;
}

const ResponsibleFormModal: React.FC<ResponsibleFormModalProps> = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState<Omit<Responsible, 'id'>>({
    relationship: '', name: '', cpf: '', phone: '', address: '', profession: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({...prev, [name]: value}));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg mx-4 transform transition-all flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center p-6 border-b border-slate-200">
          <h3 className="text-lg font-bold text-slate-800">Adicionar Responsável</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700"><CloseIcon size={24} variant="Bold" /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex-1 overflow-y-auto space-y-4">
          <Input label="Grau de Parentesco *" id="relationship" name="relationship" value={formData.relationship} onChange={handleChange} required />
          <Input label="Nome *" id="name" name="name" value={formData.name} onChange={handleChange} required />
          <Input label="CPF *" id="cpf" name="cpf" value={formData.cpf} onChange={handleChange} required />
          <Input label="Telefone *" id="phone" name="phone" value={formData.phone} onChange={handleChange} required />
          <Input label="Endereço *" id="address" name="address" value={formData.address} onChange={handleChange} required />
          <Input label="Profissão" id="profession" name="profession" value={formData.profession} onChange={handleChange} />
        </form>

        <div className="flex justify-end p-6 bg-slate-50 border-t border-slate-200 rounded-b-xl">
          <Button onClick={handleSubmit}>Salvar</Button>
        </div>
      </div>
    </div>
  );
};

export default ResponsibleFormModal;