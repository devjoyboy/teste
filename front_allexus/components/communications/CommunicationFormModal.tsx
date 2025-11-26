import React, { useState, useEffect } from 'react';
import { Communication } from '../../types';
import Button from '../ui/Button';
import { CloseIcon } from '../icons';

interface CommunicationFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (comm: Omit<Communication, 'id'| 'senderName' | 'senderAvatar' | 'senderInfo' | 'date'>) => void;
  communicationToEdit: Communication | null;
}

const initialFormData = {
  target: 'Geral' as Communication['target'],
  title: '',
  message: '',
};

const FormInput: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label: string }> = ({ label, ...props }) => (
    <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
        <input {...props} className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500" />
    </div>
);

const FormSelect: React.FC<React.SelectHTMLAttributes<HTMLSelectElement> & { label: string, children: React.ReactNode }> = ({ label, children, ...props }) => (
    <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
        <select {...props} className="w-full px-3 py-2 border border-slate-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500">
            {children}
        </select>
    </div>
);

const FormTextArea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }> = ({ label, ...props }) => (
    <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
        <textarea {...props} rows={6} className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500" />
    </div>
);


const CommunicationFormModal: React.FC<CommunicationFormModalProps> = ({ isOpen, onClose, onSave, communicationToEdit }) => {
  const [formData, setFormData] = useState(initialFormData);

  useEffect(() => {
    if (communicationToEdit) {
      setFormData({
        target: communicationToEdit.target,
        title: communicationToEdit.title,
        message: communicationToEdit.message,
      });
    } else {
      setFormData(initialFormData);
    }
  }, [communicationToEdit, isOpen]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg mx-4 transform transition-all flex flex-col" onClick={e => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="flex justify-between items-center p-6 border-b border-slate-200">
            <h3 className="text-lg font-bold text-slate-800">{communicationToEdit ? 'Editar Comunicado' : 'Criar Comunicado'}</h3>
            <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700"><CloseIcon size={24} variant="Bold" /></button>
          </div>

          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormSelect label="Destinatário *" name="target" value={formData.target} onChange={handleChange}>
                  <option>Geral</option>
                  <option>Pais e Responsáveis</option>
                  <option>Professores</option>
              </FormSelect>
              {/* This field seems pre-filled in the design */}
              <FormInput label="Nome" name="name" value="Jardim Aprendizado" disabled />
            </div>
            <FormInput label="Título *" name="title" value={formData.title} onChange={handleChange} required />
            <FormTextArea label="Comunicado *" name="message" value={formData.message} onChange={handleChange} required />
          </div>
          
          <div className="flex justify-end p-4 bg-slate-50 border-t border-slate-200 rounded-b-xl space-x-2">
            <Button type="button" variant="secondary" onClick={onClose}>Cancelar</Button>
            <Button type="submit">{communicationToEdit ? 'Salvar' : 'Adicionar'}</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CommunicationFormModal;