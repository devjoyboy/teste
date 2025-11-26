
import React from 'react';
import { Teacher } from '../../types';
import { EyeIcon, EditIcon, TrashIcon } from '../icons';

interface TeacherCardProps {
  teacher: Teacher;
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const TeacherCard: React.FC<TeacherCardProps> = ({ teacher, onView, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm text-center p-6 flex flex-col items-center group transition-all duration-300 hover:shadow-lg hover:-translate-y-1" style={{background: 'url(/noise.png)'}}>
      <img
        src={teacher.avatarUrl}
        alt={teacher.name}
        className="w-20 h-20 rounded-full object-cover mb-4 border-4 border-white shadow-md"
      />
      <h3 className="text-lg font-bold text-slate-800">{teacher.name}</h3>
      <p className="text-sm text-slate-500">Professor(a)</p>
      <p className="text-xs text-slate-500 mt-2">{teacher.phone}</p>
      <p className="text-xs text-slate-500">{teacher.email}</p>
      
      <div className="mt-4 pt-4 border-t border-slate-200 w-full flex justify-center space-x-3">
        <button onClick={onView} className="p-2.5 rounded-full bg-primary-100 text-primary-600 hover:bg-primary-200 transition-colors" aria-label={`Visualizar ${teacher.name}`}>
          <EyeIcon size={18} />
        </button>
        <button onClick={onEdit} className="p-2.5 rounded-full bg-primary-100 text-primary-600 hover:bg-primary-200 transition-colors" aria-label={`Editar ${teacher.name}`}>
          <EditIcon size={18} />
        </button>
        <button onClick={onDelete} className="p-2.5 rounded-full bg-primary-100 text-primary-600 hover:bg-primary-200 transition-colors" aria-label={`Deletar ${teacher.name}`}>
          <TrashIcon size={18} />
        </button>
      </div>
    </div>
  );
};

export default TeacherCard;