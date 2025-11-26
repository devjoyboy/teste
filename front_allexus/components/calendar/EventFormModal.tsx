
import React, { useState, useEffect } from 'react';
import { CalendarEvent } from '../../types';
import Button from '../ui/Button';
import { CloseIcon } from '../icons';

interface EventFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (event: Omit<CalendarEvent, 'id' | 'color' | 'icon'>) => void;
  eventToEdit: CalendarEvent | null;
  selectedDate: Date;
}

const initialFormData = {
  date: '',
  type: 'Reunião' as CalendarEvent['type'],
  title: '',
  description: '',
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
        <textarea {...props} rows={4} className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500" />
    </div>
);

const EventFormModal: React.FC<EventFormModalProps> = ({ isOpen, onClose, onSave, eventToEdit, selectedDate }) => {
  const [formData, setFormData] = useState(initialFormData);

  useEffect(() => {
    if (isOpen) {
        if (eventToEdit) {
            // FIX: Explicitly set form data to match the state's type, providing a default for the optional `description` field.
            setFormData({
                date: eventToEdit.date,
                type: eventToEdit.type,
                title: eventToEdit.title,
                description: eventToEdit.description || '',
            });
        } else {
            setFormData({
                ...initialFormData,
                date: selectedDate.toISOString().split('T')[0],
            });
        }
    }
  }, [eventToEdit, isOpen, selectedDate]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg mx-4 transform transition-all flex flex-col" onClick={e => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="flex justify-between items-center p-6 border-b border-slate-200">
            <h3 className="text-lg font-bold text-slate-800">{eventToEdit ? 'Editar Marcador' : 'Criar Marcador'}</h3>
            <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700"><CloseIcon size={24} variant="Bold" /></button>
          </div>

          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormInput label="Data *" name="date" type="date" value={formData.date} onChange={handleChange} required />
              <FormSelect label="Tipo *" name="type" value={formData.type} onChange={handleChange}>
                  <option>Reunião</option>
                  <option>Aniversário</option>
                  <option>Passeio Escolar</option>
                  <option>Outros</option>
              </FormSelect>
            </div>
            <FormInput label="Título *" name="title" value={formData.title} onChange={handleChange} required />
            <FormTextArea label="Descrição" name="description" value={formData.description} onChange={handleChange} />
          </div>
          
          <div className="flex justify-end p-4 bg-slate-50 border-t border-slate-200 rounded-b-xl space-x-2">
            <Button type="button" variant="secondary" onClick={onClose}>Cancelar</Button>
            <Button type="submit">{eventToEdit ? 'Salvar' : 'Adicionar'}</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EventFormModal;