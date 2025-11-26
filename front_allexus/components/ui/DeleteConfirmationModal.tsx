
import React from 'react';
import Button from './Button';
import { CloseIcon } from '../icons';

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
}

const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({ isOpen, onClose, onConfirm, title, message }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg shadow-xl w-full max-w-sm mx-4 transform transition-all"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-6">
            <h3 className="text-lg font-bold text-slate-800">{title}</h3>
            <p className="mt-2 text-sm text-slate-600">
                {message}
            </p>
        </div>
        <div className="flex justify-end items-center p-4 bg-slate-50 border-t border-slate-200 rounded-b-lg space-x-2">
          <Button variant="secondary" onClick={onClose}>Fechar</Button>
          <Button onClick={onConfirm}>Continuar</Button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;