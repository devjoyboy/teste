import React from 'react';
import { MOCK_STUDENTS, MOCK_COMMUNICATIONS, MOCK_GRADES, MOCK_INSTALLMENTS, MOCK_SUBJECTS, MOCK_CLASSES_DETAILED } from '../../../lib/mockData';
import { AcademicCapIcon, CalendarDaysIcon, BanknotesIcon } from '../../icons';

const PageTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h1 className="text-2xl font-bold text-slate-800 mb-6">{children}</h1>
);

const Card: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
    <div className={`bg-white rounded-xl border border-slate-200 shadow-sm p-4 ${className}`}>
        {children}
    </div>
);

// --- HOME PAGE ---
export const ParentHomePage: React.FC = () => {
    const student = MOCK_STUDENTS[0];
    const quickActions = [
        { label: 'Boletim', icon: AcademicCapIcon, color: 'bg-blue-500' },
        { label: 'Horários', icon: CalendarDaysIcon, color: 'bg-amber-500' },
        { label: 'Financeiro', icon: BanknotesIcon, color: 'bg-green-500' },
    ];
    return (
        <div>
            <Card className="flex items-center gap-4 mb-6">
                <img src={student.avatarUrl} alt={student.name} className="w-16 h-16 rounded-full" />
                <div>
                    <p className="font-bold text-lg text-slate-800">{student.name}</p>
                    <p className="text-sm text-slate-500">{MOCK_CLASSES_DETAILED.find(c => c.id === student.classId)?.name} - {student.shift}</p>
                </div>
            </Card>
            
            <div className="grid grid-cols-3 gap-3 mb-6">
                {quickActions.map(action => (
                    <button key={action.label} className="flex flex-col items-center justify-center p-3 bg-white rounded-xl border border-slate-200 shadow-sm text-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white mb-2 ${action.color}`}>
                            <action.icon size={20} />
                        </div>
                        <span className="text-xs font-semibold text-slate-700">{action.label}</span>
                    </button>
                ))}
            </div>

            <div>
                <h2 className="font-bold text-slate-800 mb-2">Últimos Comunicados</h2>
                <div className="space-y-3">
                    {MOCK_COMMUNICATIONS.slice(0,2).map(comm => (
                        <Card key={comm.id}>
                            <p className="font-semibold text-sm text-slate-700">{comm.title}</p>
                            <p className="text-xs text-slate-500 line-clamp-2">{comm.message}</p>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
};

// --- GRADES PAGE ---
export const ParentGradesPage: React.FC = () => {
    const getGradeColor = (grade: number | null) => {
        if (grade === null) return 'text-slate-500';
        if (grade >= 7) return 'text-green-600 font-bold';
        if (grade >= 5) return 'text-amber-600 font-bold';
        return 'text-red-600 font-bold';
    };
    return (
        <div>
            <PageTitle>Boletim</PageTitle>
            <Card>
                <div className="divide-y divide-slate-200">
                {MOCK_GRADES.map(g => (
                    <div key={g.subjectId} className="py-3">
                        <p className="font-bold text-slate-800 mb-2">{g.subjectName}</p>
                        <div className="grid grid-cols-4 gap-2 text-center text-sm">
                            {g.units.map(u => (
                                <div key={u.unit}>
                                    <p className="text-xs text-slate-500">{u.unit}º Bim.</p>
                                    <p className={getGradeColor(u.grade)}>{u.grade?.toFixed(1) ?? '-'}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
                </div>
            </Card>
        </div>
    );
};

// --- SCHEDULE PAGE ---
export const ParentSchedulePage: React.FC = () => {
     const schedule = {
        'Segunda': [{time: '08:00', subject: 'Português'}, {time: '09:00', subject: 'Matemática'}],
        'Terça': [{time: '08:00', subject: 'História'}, {time: '10:00', subject: 'Artes'}],
    };
     return (
        <div>
            <PageTitle>Horários</PageTitle>
             <div className="space-y-4">
            {Object.entries(schedule).map(([day, classes]) => (
                <div key={day}>
                    <h2 className="font-bold text-slate-700 mb-2">{day}</h2>
                    <Card className="space-y-3 divide-y divide-slate-100">
                        {classes.map(c => (
                            <div key={c.time} className="flex items-center justify-between text-sm pt-3 first:pt-0">
                                <span className="font-semibold text-slate-600">{c.time}</span>
                                <span className="text-slate-800">{c.subject}</span>
                            </div>
                        ))}
                    </Card>
                </div>
            ))}
            </div>
        </div>
    );
};

// --- FINANCIALS PAGE ---
export const ParentFinancialsPage: React.FC = () => {
    const getStatusClass = (status: string) => {
        if (status === 'Pago') return { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-300' };
        if (status === 'Pendente') return { bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-300' };
        return { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-300' };
    }
    return (
        <div>
            <PageTitle>Financeiro</PageTitle>
            <div className="space-y-3">
            {MOCK_INSTALLMENTS.filter(i => i.studentId === MOCK_STUDENTS[0].id).map(inst => {
                const statusStyle = getStatusClass(inst.status);
                return (
                     <Card key={inst.id} className={`border-l-4 ${statusStyle.border}`}>
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="font-bold text-slate-800">Mensalidade - Abril</p>
                                <p className="text-sm text-slate-500">Vencimento: {new Date(inst.dueDate).toLocaleDateString('pt-BR')}</p>
                            </div>
                             <span className={`px-3 py-1 text-xs font-bold rounded-full ${statusStyle.bg} ${statusStyle.text}`}>{inst.status}</span>
                        </div>
                     </Card>
                )
            })}
            </div>
        </div>
    );
};

// --- CURRICULUM PAGE ---
export const ParentCurriculumPage: React.FC = () => {
    return (
         <div>
            <PageTitle>Matérias</PageTitle>
            <div className="space-y-3">
            {MOCK_SUBJECTS.map(subject => (
                <Card key={subject.id} className="flex items-center gap-4">
                    <img src={subject.imageUrl} alt={subject.name} className="w-16 h-16 rounded-lg object-cover" />
                    <div>
                        <p className="font-bold text-slate-800">{subject.name}</p>
                        <p className="text-sm text-slate-500">{subject.isExtracurricular ? `Extra-curricular - R$ ${subject.value}` : 'Curricular'}</p>
                    </div>
                </Card>
            ))}
            </div>
        </div>
    );
};