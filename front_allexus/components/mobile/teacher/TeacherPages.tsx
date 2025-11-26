import React, { useState } from 'react';
import { MOCK_TEACHERS, MOCK_CLASSES_DETAILED, MOCK_STUDENTS, MOCK_SUBJECTS, MOCK_FEED_POSTS } from '../../../lib/mockData';
import { useAuth } from '../../../hooks/useAuth';
import { ArrowLeftIcon } from '../../icons';
import { Student, Class, FeedPost } from '../../../types';
import PostCreator from './PostCreator';
import FeedPostCard from './FeedPostCard';


const PageTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h1 className="text-2xl font-bold text-slate-800 my-2 lg:my-0 lg:mb-6">{children}</h1>
);

const Card: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
    <div className={`bg-white rounded-xl border border-slate-200 shadow-sm p-4 ${className}`}>
        {children}
    </div>
);

// --- FEED PAGE ---
export const TeacherFeedPage: React.FC = () => {
    const { user } = useAuth();
    const [posts, setPosts] = useState<FeedPost[]>(MOCK_FEED_POSTS);
    const teacherData = MOCK_TEACHERS.find(t => t.email === user?.email);

    const handleAddPost = (postData: { text: string; classTags: string[]; images: string[] }) => {
        if (!teacherData) return;
        const newPost: FeedPost = {
            id: `post-${Date.now()}`,
            authorName: teacherData.name,
            authorAvatar: teacherData.avatarUrl,
            timestamp: new Date().toISOString(),
            ...postData
        };
        setPosts(prev => [newPost, ...prev]);
    };

    return (
        <div className="pt-4 lg:pt-0">
            <PostCreator onAddPost={handleAddPost} />
            <div className="space-y-4 mt-6">
                {posts.map(post => <FeedPostCard key={post.id} post={post} />)}
            </div>
        </div>
    );
}

// --- SCHEDULE PAGE ---
export const TeacherSchedulePage: React.FC = () => {
    const schedule = {
        'Segunda': [{time: '08:00', subject: 'Português', class: 'Infantil 1'}, {time: '09:00', subject: 'Português', class: 'Infantil 2'}],
        'Terça': [{time: '08:00', subject: 'História', class: 'Infantil 1'}, {time: '10:00', subject: 'História', class: 'Infantil 2'}],
    };
    return (
        <div>
            <PageTitle>Meus Horários</PageTitle>
            <div className="space-y-4">
            {Object.entries(schedule).map(([day, classes]) => (
                <div key={day}>
                    <h2 className="font-bold text-slate-700 mb-2">{day}</h2>
                    <Card className="space-y-3">
                        {classes.map(c => (
                            <div key={c.time} className="flex items-center justify-between text-sm">
                                <span className="font-semibold text-slate-600">{c.time}</span>
                                <span className="text-slate-800">{c.subject}</span>
                                <span className="px-2 py-0.5 bg-primary-100 text-primary-700 text-xs font-medium rounded-full">{c.class}</span>
                            </div>
                        ))}
                    </Card>
                </div>
            ))}
            </div>
        </div>
    );
};

// --- CLASSES PAGE ---
const StudentList: React.FC<{ classData: Class, onBack: () => void }> = ({ classData, onBack }) => {
    const students = MOCK_STUDENTS.filter(s => s.classId === classData.id);
    const [attendance, setAttendance] = useState<Record<string, 'present' | 'absent'>>({});

    const toggleAttendance = (studentId: string, status: 'present' | 'absent') => {
        setAttendance(prev => ({ ...prev, [studentId]: status }));
    };

    return (
        <div>
            <div className="flex items-center my-6 lg:my-0 lg:mb-6">
                <button onClick={onBack} className="mr-4 p-2 rounded-full hover:bg-slate-100">
                    <ArrowLeftIcon size={20} className="text-slate-600" />
                </button>
                <h1 className="text-2xl font-bold text-slate-800">Alunos - {classData.name}</h1>
            </div>
            <p className="text-sm text-slate-600 mb-4">Marque a presença dos alunos para a aula de hoje.</p>
            <div className="space-y-3">
                {students.map(student => {
                    const status = attendance[student.id];
                    return (
                        <Card key={student.id} className="flex items-center justify-between">
                             <div className="flex items-center gap-3">
                                <img src={student.avatarUrl} alt={student.name} className="w-10 h-10 rounded-full"/>
                                <div>
                                    <p className="font-semibold text-slate-800 text-sm">{student.name}</p>
                                    <p className="text-xs text-slate-500">ID: {student.id}</p>
                                </div>
                             </div>
                             <div className="flex items-center gap-2">
                                <button onClick={() => toggleAttendance(student.id, 'present')} className={`px-3 py-1 text-xs rounded-full border ${status === 'present' ? 'bg-green-500 text-white border-green-500' : 'bg-white text-slate-600'}`}>Presente</button>
                                <button onClick={() => toggleAttendance(student.id, 'absent')} className={`px-3 py-1 text-xs rounded-full border ${status === 'absent' ? 'bg-red-500 text-white border-red-500' : 'bg-white text-slate-600'}`}>Faltou</button>
                             </div>
                        </Card>
                    )
                })}
            </div>
        </div>
    );
};

export const TeacherClassesPage: React.FC = () => {
    const { user } = useAuth();
    const teacherData = MOCK_TEACHERS.find(t => t.email === user?.email);
    const [selectedClass, setSelectedClass] = useState<Class | null>(null);

    const teacherClasses = MOCK_CLASSES_DETAILED.filter(c => teacherData?.classes?.some(tc => tc.id === c.id));
    
    if (selectedClass) {
        return <StudentList classData={selectedClass} onBack={() => setSelectedClass(null)} />
    }

    return (
        <div>
            <PageTitle>Minhas Turmas</PageTitle>
            {teacherClasses.length > 0 ? (
                <div className="space-y-4">
                    {teacherClasses.map(cls => (
                        <Card key={cls.id} className="flex items-center justify-between">
                            <div>
                                <p className="font-bold text-slate-800">{cls.name}</p>
                                <p className="text-sm text-slate-500">{cls.studentCount} alunos</p>
                            </div>
                            <button onClick={() => setSelectedClass(cls)} className="px-4 py-2 bg-primary-600 text-white text-sm font-semibold rounded-lg">Ver Alunos</button>
                        </Card>
                    ))}
                </div>
            ) : (
                 <Card>
                    <div className="text-center py-8">
                        <h3 className="font-bold text-lg text-slate-700">Ops!</h3>
                        <p className="text-sm text-slate-500 mt-2">Parece que você ainda não foi atribuído a nenhuma turma.</p>
                    </div>
                </Card>
            )}
        </div>
    );
};

// --- CURRICULUM PAGE ---
export const TeacherCurriculumPage: React.FC = () => {
    const { user } = useAuth();
    const teacherData = MOCK_TEACHERS.find(t => t.email === user?.email);
    const subjects = MOCK_SUBJECTS.filter(s => teacherData?.subjects.some(ts => ts.id === s.id));
    return (
         <div>
            <PageTitle>Grade Curricular</PageTitle>
            <div className="space-y-3">
            {subjects.map(subject => (
                <Card key={subject.id} className="flex items-center gap-4">
                    <img src={subject.imageUrl} alt={subject.name} className="w-16 h-16 rounded-lg object-cover" />
                    <div>
                        <p className="font-bold text-slate-800">{subject.name}</p>
                        <p className="text-sm text-slate-500">{subject.isExtracurricular ? 'Extra-curricular' : 'Curricular'}</p>
                    </div>
                </Card>
            ))}
            </div>
        </div>
    )
};