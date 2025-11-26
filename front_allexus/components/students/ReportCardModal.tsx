
import React from 'react';
import { Student, Grade } from '../../types';
import Button from '../ui/Button';
import { CloseIcon, AddIcon } from '../icons';

interface ReportCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: Student | null;
  grades: Grade[];
  onOpenAddGrades: () => void;
}

const ReportCardModal: React.FC<ReportCardModalProps> = ({ isOpen, onClose, student, grades, onOpenAddGrades }) => {
  if (!isOpen || !student) return null;

  const getGradeColor = (grade: number | null) => {
    if (grade === null) return 'bg-slate-200';
    if (grade >= 7) return 'bg-green-100 text-green-800';
    if (grade >= 5) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl mx-4 transform transition-all flex flex-col max-h-[90vh]" onClick={e => e.stopPropagation()}>
        <header className="flex justify-between items-center p-6 border-b border-slate-200">
          <div>
            <h3 className="text-lg font-bold text-slate-800">Boletim</h3>
            <p className="text-sm text-slate-600">{student.name} ({student.id})</p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="secondary">Ano Letivo de 2024</Button>
            <Button onClick={onOpenAddGrades}><AddIcon size={16} className="mr-2"/> Adicionar Notas</Button>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-700"><CloseIcon size={24} variant="Bold" /></button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Disciplina</th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">1º Bim.</th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">2º Bim.</th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">3º Bim.</th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">4º Bim.</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {grades.map(grade => (
                  <tr key={grade.subjectId}>
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-slate-800">{grade.subjectName}</td>
                    {grade.units.map(unit => (
                      <td key={unit.unit} className="px-4 py-3 whitespace-nowrap text-sm text-center">
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getGradeColor(unit.grade)}`}>
                          {unit.grade !== null ? unit.grade.toFixed(1) : '-'}
                        </span>
                      </td>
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

export default ReportCardModal;