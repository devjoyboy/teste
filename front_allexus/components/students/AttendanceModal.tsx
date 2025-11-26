
import React from 'react';
import { Student, AttendanceRecord } from '../../types';
import Button from '../ui/Button';
import { CloseIcon } from '../icons';

interface AttendanceModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: Student | null;
  attendance: AttendanceRecord[];
}

const AttendanceModal: React.FC<AttendanceModalProps> = ({ isOpen, onClose, student, attendance }) => {
  if (!isOpen || !student) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl mx-4 transform transition-all flex flex-col max-h-[90vh]" onClick={e => e.stopPropagation()}>
        <header className="flex justify-between items-center p-6 border-b border-slate-200">
          <div>
            <h3 className="text-lg font-bold text-slate-800">Frequência</h3>
            <p className="text-sm text-slate-600">{student.name} ({student.id})</p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="secondary">Ano Letivo de 2024</Button>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-700"><CloseIcon size={24} variant="Bold" /></button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <table className="min-w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th rowSpan={2} className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider border-b border-slate-200">Disciplina</th>
                  <th colSpan={2} className="px-4 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider border-b border-slate-200">1º Bim.</th>
                  <th colSpan={2} className="px-4 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider border-b border-slate-200">2º Bim.</th>
                  <th colSpan={2} className="px-4 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider border-b border-slate-200">3º Bim.</th>
                  <th colSpan={2} className="px-4 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider border-b border-slate-200">4º Bim.</th>
                </tr>
                 <tr>
                    {Array.from({length: 4}).map((_, i) => (
                        <React.Fragment key={i}>
                            <th className="px-2 py-2 text-center text-xs font-medium text-slate-400 uppercase tracking-wider border-b border-slate-200">Faltas</th>
                            <th className="px-2 py-2 text-center text-xs font-medium text-slate-400 uppercase tracking-wider border-b border-slate-200">% Freq.</th>
                        </React.Fragment>
                    ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {attendance.map(record => (
                  <tr key={record.subjectId}>
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-slate-800">{record.subjectName}</td>
                    {record.bimesters.map(bim => (
                      <React.Fragment key={bim.bimester}>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-center text-slate-600">{bim.absences}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-center text-slate-600">{bim.frequency}%</td>
                      </React.Fragment>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AttendanceModal;