
import React from 'react';
import { Student } from '../../types';
import { CloseIcon } from '../icons';
import Button from '../ui/Button';

interface StudentDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: Student | null;
  onOpenReportCard: () => void;
  onOpenAttendance: () => void;
}

const DetailItem: React.FC<{ label: string; value: string | undefined | React.ReactNode }> = ({ label, value }) => (
    <div>
        <p className="text-xs text-slate-500">{label}</p>
        <p className="text-sm font-medium text-slate-800">{value || '-'}</p>
    </div>
);

const StudentDetailsModal: React.FC<StudentDetailsModalProps> = ({ isOpen, onClose, student, onOpenReportCard, onOpenAttendance }) => {
  if (!isOpen || !student) return null;
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', { year: 'numeric', month: '2-digit', day: '2-digit' });
  };

  return (
    <div className={`fixed inset-0 z-50 transition-opacity duration-300 ${isOpen ? 'bg-black bg-opacity-60' : 'bg-transparent pointer-events-none'}`} onClick={onClose}>
        <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`} onClick={e => e.stopPropagation()}>
            <div className="flex flex-col h-full">
                <header className="p-6 flex justify-between items-center border-b border-slate-200 flex-shrink-0">
                    <h3 className="text-lg font-bold text-slate-800">Detalhes do Aluno</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-700"><CloseIcon size={24} variant="Bold" /></button>
                </header>
                
                <main className="flex-1 overflow-y-auto p-6 bg-slate-50" style={{background: 'url(/noise.png)'}}>
                    <div className="text-center mb-6">
                        <img src={student.avatarUrl} alt={student.name} className="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-4 border-white shadow-lg" />
                        <h2 className="text-xl font-bold text-slate-900">{student.name}</h2>
                        <p className="text-sm text-slate-600">Infantil 4</p>
                    </div>

                    <div className="bg-white p-4 rounded-lg border border-slate-200">
                         <div className="grid grid-cols-2 gap-y-5 gap-x-4">
                            <DetailItem label="Nascimento" value={formatDate(student.birthDate)} />
                            <DetailItem label="Gênero" value={student.gender} />
                            <DetailItem label="CPF" value={student.cpf} />
                            <DetailItem label="Turno" value={student.shift} />
                            <DetailItem label="Turma" value={"Infantil 4"} />
                            <DetailItem label="Atividades Ext." value={"Jiu-Jitsu e Ballet"} />
                            {student.responsibles.map((resp, index) => (
                                <React.Fragment key={resp.id}>
                                    <DetailItem label={`Responsável ${index + 1}`} value={resp.name} />
                                    <DetailItem label="Telefone" value={resp.phone} />
                                </React.Fragment>
                            ))}
                            <DetailItem label="Tipo Sanguíneo" value={student.bloodType} />
                            <DetailItem label="Observação" value={student.observations} />
                         </div>
                    </div>
                </main>

                <footer className="p-6 bg-white border-t border-slate-200 flex-shrink-0 flex items-center justify-center space-x-4">
                    <Button onClick={onOpenReportCard}>Boletim</Button>
                    <Button variant="secondary" onClick={onOpenAttendance}>Frequência</Button>
                </footer>
            </div>
        </div>
    </div>
  );
};

export default StudentDetailsModal;