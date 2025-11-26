
import React from 'react';
import { Teacher } from '../../types';
import { CloseIcon, WhatsappIcon, EmailIcon } from '../icons';

interface TeacherDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  teacher: Teacher | null;
}

const DetailItem: React.FC<{ label: string; value: string | undefined }> = ({ label, value }) => (
    <div>
        <p className="text-xs text-slate-500">{label}</p>
        <p className="text-sm font-medium text-slate-800">{value || '-'}</p>
    </div>
);


const TeacherDetailsModal: React.FC<TeacherDetailsModalProps> = ({ isOpen, onClose, teacher }) => {
  if (!isOpen || !teacher) return null;
  
  const calculateAge = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    return age;
  };

  return (
    <div className={`fixed inset-0 z-50 transition-opacity duration-300 ${isOpen ? 'bg-black bg-opacity-60' : 'bg-transparent pointer-events-none'}`} onClick={onClose}>
        <div
            className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
            onClick={e => e.stopPropagation()}
        >
            <div className="flex flex-col h-full">
                <header className="p-6 flex justify-between items-center border-b border-slate-200 flex-shrink-0">
                    <h3 className="text-lg font-bold text-slate-800">Detalhes do Professor</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-700">
                        <CloseIcon size={24} variant="Bold" />
                    </button>
                </header>
                
                <main className="flex-1 overflow-y-auto p-6" style={{background: 'url(/noise.png)'}}>
                    <div className="text-center mb-6">
                        <img
                            src={teacher.avatarUrl}
                            alt={teacher.name}
                            className="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-4 border-white shadow-lg"
                        />
                        <h2 className="text-xl font-bold text-slate-900">{teacher.name}</h2>
                        <p className="text-sm text-slate-600">Professor(a) Geral</p>
                        <div className="mt-4 flex justify-center space-x-3">
                             <button className="p-2.5 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors" aria-label={`Whatsapp ${teacher.name}`}>
                                <WhatsappIcon size={20} variant="Bold" />
                            </button>
                             <button className="p-2.5 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors" aria-label={`Email ${teacher.name}`}>
                                <EmailIcon size={20} variant="Bold" />
                            </button>
                        </div>
                    </div>

                    <div className="border-t border-slate-200 pt-6">
                         <div className="grid grid-cols-2 gap-y-5 gap-x-4">
                            <DetailItem label="Idade" value={`${calculateAge(teacher.birthDate)} anos`} />
                            <DetailItem label="Gênero" value={teacher.gender} />
                            <DetailItem label="CPF" value={teacher.cpf} />
                            <DetailItem label="Grau de Instrução" value={teacher.educationLevel} />
                            <DetailItem label="Área de Formação" value={teacher.fieldOfStudy} />
                         </div>
                    </div>
                    
                    <div className="mt-6 border-t border-slate-200 pt-6 space-y-4">
                        <div>
                             <p className="text-xs text-slate-500 mb-1">Turma(s)</p>
                             <p className="text-sm font-medium text-slate-800">{teacher.classes?.map(c => c.name).join(', ') || 'Nenhuma turma atribuída'}</p>
                        </div>
                         <div>
                             <p className="text-xs text-slate-500 mb-1">Matéria(s)</p>
                             <p className="text-sm font-medium text-slate-800">{teacher.subjects.map(s => s.name).join(', ') || 'Nenhuma matéria atribuída'}</p>
                        </div>
                    </div>

                </main>
            </div>
        </div>
    </div>
  );
};

export default TeacherDetailsModal;