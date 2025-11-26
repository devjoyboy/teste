import React from 'react';
import { Subject } from '../../types';
import { EyeIcon, EditIcon, TrashIcon } from '../icons';

interface SubjectCardProps {
  subject: Subject;
  onEdit: () => void;
  onDelete: () => void;
}

const SubjectCard: React.FC<SubjectCardProps> = ({ subject, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col group transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div className="relative h-32 rounded-t-xl overflow-hidden">
        <img src={subject.imageUrl} alt={subject.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      </div>
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-800">{subject.name}</h3>
          <p className="text-xs text-slate-500">{subject.isExtracurricular ? `Extra-curricular - R$ ${subject.value?.toFixed(2)}` : 'Curricular'}</p>
        </div>
        <div className="mt-4 flex justify-end space-x-2">
            <button className="p-2.5 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors"><EyeIcon size={16} variant="Bold" /></button>
            <button onClick={onEdit} className="p-2.5 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors"><EditIcon size={16} variant="Bold" /></button>
            <button onClick={onDelete} className="p-2.5 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors"><TrashIcon size={16} variant="Bold" /></button>
        </div>
      </div>
    </div>
  );
};

export default SubjectCard;