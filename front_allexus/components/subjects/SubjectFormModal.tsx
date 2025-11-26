
import React, { useState, useEffect } from 'react';
import { Subject } from '../../types';
import Button from '../ui/Button';
import { CloseIcon, ImageIcon } from '../icons';

interface SubjectFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (subject: Omit<Subject, 'id'>) => void;
  subjectToEdit: Subject | null;
}

const initialFormData: Omit<Subject, 'id'> = {
  name: '',
  isExtracurricular: false,
  value: null,
  imageUrl: '',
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


const SubjectFormModal: React.FC<SubjectFormModalProps> = ({ isOpen, onClose, onSave, subjectToEdit }) => {
  const [formData, setFormData] = useState(initialFormData);

  useEffect(() => {
    if (subjectToEdit) {
      setFormData(subjectToEdit);
    } else {
      setFormData(initialFormData);
    }
  }, [subjectToEdit, isOpen]);
  
  // FIX: Handle isExtracurricular select to store a boolean, and handle other inputs generically. This resolves multiple type errors.
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'isExtracurricular') {
        setFormData(prev => ({ ...prev, isExtracurricular: value === 'Sim' }));
    } else {
        setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  // FIX: Simplify submit handler as `isExtracurricular` is now always a boolean in the form state.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dataToSave = {
        ...formData,
        value: formData.isExtracurricular ? parseFloat(String(formData.value)) || 0 : null
    };
    onSave(dataToSave);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg mx-4 transform transition-all flex flex-col" onClick={e => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="flex justify-between items-center p-6 border-b border-slate-200">
            <h3 className="text-lg font-bold text-slate-800">{subjectToEdit ? 'Editar Matéria' : 'Adicionar Matéria'}</h3>
            <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700"><CloseIcon size={24} variant="Bold" /></button>
          </div>

          <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
            <FormInput label="Nome *" name="name" value={formData.name} onChange={handleChange} required />
            <div className="grid grid-cols-2 gap-4">
                <FormSelect label="Extra-curricular *" name="isExtracurricular" value={formData.isExtracurricular ? 'Sim' : 'Não'} onChange={handleChange}>
                    <option value="Não">Não</option>
                    <option value="Sim">Sim</option>
                </FormSelect>
                {/* FIX: Correctly disable the input based on the boolean value of `isExtracurricular`. */}
                <FormInput label="Valor" name="value" type="number" value={formData.value || ''} onChange={handleChange} disabled={!formData.isExtracurricular} />
            </div>
            
            {/* Unidades - Simplified for this context */}
            <div className="grid grid-cols-2 gap-4">
                <FormInput label="Início da Unidade I" type="text" placeholder="Dia / Mês" />
                <FormInput label="Início da Unidade II" type="text" placeholder="Dia / Mês" />
                <FormInput label="Início da Unidade III" type="text" placeholder="Dia / Mês" />
                <FormInput label="Início da Unidade IV" type="text" placeholder="Dia / Mês" />
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Adicionar uma foto *</label>
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-md bg-slate-100 flex items-center justify-center">
                        {formData.imageUrl ? <img src={formData.imageUrl} alt="preview" className="w-full h-full object-cover rounded-md"/> : <ImageIcon size={32} className="text-slate-400"/>}
                    </div>
                    <Button type="button" variant="secondary">Carregar Imagem</Button>
                </div>
            </div>
          </div>
          
          <div className="flex justify-end p-4 bg-slate-50 border-t border-slate-200 rounded-b-xl space-x-2">
            <Button type="button" variant="secondary" onClick={onClose}>Cancelar</Button>
            <Button type="submit">{subjectToEdit ? 'Salvar' : 'Adicionar'}</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SubjectFormModal;