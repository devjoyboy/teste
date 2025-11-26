import React, { useState } from 'react';
import { useAuth } from '../../../hooks/useAuth';
import { MOCK_TEACHERS, MOCK_CLASSES_DETAILED } from '../../../lib/mockData';
import { ImageIcon, LinkIcon, SendIcon } from '../../icons';
import SelectClassModal from './SelectClassModal';
import { Class } from '../../../types';

interface PostCreatorProps {
    onAddPost: (postData: { text: string; classTags: string[]; images: string[] }) => void;
}

const PostCreator: React.FC<PostCreatorProps> = ({ onAddPost }) => {
    const { user } = useAuth();
    const teacherData = MOCK_TEACHERS.find(t => t.email === user?.email);
    
    const [text, setText] = useState('');
    const [selectedClasses, setSelectedClasses] = useState<Class[]>([]);
    const [isModalOpen, setModalOpen] = useState(false);

    const teacherClasses = MOCK_CLASSES_DETAILED.filter(c => teacherData?.classes?.some(tc => tc.id === c.id));

    const handleSubmit = () => {
        if (!text.trim() || selectedClasses.length === 0) {
            alert("Por favor, escreva uma mensagem e selecione pelo menos uma turma.");
            return;
        }
        onAddPost({
            text,
            classTags: selectedClasses.map(c => c.name),
            images: [], // Placeholder for image upload functionality
        });
        setText('');
        setSelectedClasses([]);
    };

    const getSelectedClassesLabel = () => {
        if (selectedClasses.length === 0) return 'Selecionar Turma';
        if (selectedClasses.length === 1) return selectedClasses[0].name;
        return `${selectedClasses.length} turmas`;
    }

    return (
        <>
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="w-full h-24 p-2 border-none focus:ring-0 resize-none text-slate-700 placeholder:text-slate-400"
                    placeholder="Como foi a aula de hoje?"
                />
                <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-200">
                    <button 
                        onClick={() => setModalOpen(true)}
                        className="px-3 py-1.5 text-xs font-semibold bg-primary-100 text-primary-700 rounded-lg hover:bg-primary-200"
                    >
                        {getSelectedClassesLabel()}
                    </button>
                    <div className="flex items-center gap-1">
                        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full"><ImageIcon size={20}/></button>
                        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full"><LinkIcon size={20}/></button>
                        <button onClick={handleSubmit} className="p-2 text-primary-600 hover:bg-primary-50 rounded-full"><SendIcon size={20} variant="Bold"/></button>
                    </div>
                </div>
            </div>
            <SelectClassModal
                isOpen={isModalOpen}
                onClose={() => setModalOpen(false)}
                onSave={(classes) => {
                    setSelectedClasses(classes);
                    setModalOpen(false);
                }}
                allClasses={teacherClasses}
                initialSelectedClasses={selectedClasses}
            />
        </>
    );
};

export default PostCreator;