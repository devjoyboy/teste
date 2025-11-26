import React from 'react';
import { Communication } from '../../types';
import { EyeIcon, TrashIcon } from '../icons';

interface CommunicationCardProps {
  communication: Communication;
  onEdit: () => void;
  onDelete: () => void;
}

const CommunicationCard: React.FC<CommunicationCardProps> = ({ communication, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col p-5">
        <header className="flex items-center justify-between mb-3">
             <div className="flex items-center gap-3">
                <img src={communication.senderAvatar} alt={communication.senderName} className="w-10 h-10 rounded-full object-cover"/>
                <div>
                    <p className="font-bold text-sm text-slate-800">{communication.senderName}</p>
                    <p className="text-xs text-slate-500">{communication.senderInfo}</p>
                </div>
             </div>
             <span className="text-xs text-slate-400">{new Date(communication.date).toLocaleDateString('pt-BR')}</span>
        </header>
        <main className="flex-1 mb-4">
            <h3 className="font-bold text-slate-800 mb-1">{communication.title}</h3>
            <p className="text-sm text-slate-600 line-clamp-3">
                {communication.message}
            </p>
        </main>
        <footer className="flex justify-end items-center gap-2">
            <button onClick={onEdit} className="p-2.5 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors"><EyeIcon size={16} variant="Bold" /></button>
            <button onClick={onDelete} className="p-2.5 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors"><TrashIcon size={16} variant="Bold" /></button>
        </footer>
    </div>
  );
};

export default CommunicationCard;