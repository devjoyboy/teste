import React, { useState, useMemo, useEffect } from 'react';
import { getSubjects, createSubject, updateSubject, deleteSubject } from '../../lib/api';
import { Subject } from '../../types';
import { SearchIcon, AddIcon } from '../icons';
import Button from '../ui/Button';
import Pagination from '../ui/Pagination';
import DeleteConfirmationModal from '../ui/DeleteConfirmationModal';
import SubjectCard from '../subjects/SubjectCard';
import SubjectFormModal from '../subjects/SubjectFormModal';

const ITEMS_PER_PAGE = 8;

const SubjectsPage: React.FC = () => {
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    
    const [isFormModalOpen, setFormModalOpen] = useState(false);
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    
    const [subjectToEdit, setSubjectToEdit] = useState<Subject | null>(null);
    const [subjectToDelete, setSubjectToDelete] = useState<Subject | null>(null);

    useEffect(() => {
        const fetchSubjects = async () => {
            try {
                setIsLoading(true);
                const data = await getSubjects();
                setSubjects(data);
            } catch (err) {
                setError("Falha ao buscar as matérias.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchSubjects();
    }, []);


    const filteredSubjects = useMemo(() => {
        return subjects.filter(subject =>
            subject.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [subjects, searchQuery]);

    const paginatedSubjects = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredSubjects.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [filteredSubjects, currentPage]);

    const openAddModal = () => { setSubjectToEdit(null); setFormModalOpen(true); };
    const openEditModal = (subject: Subject) => { setSubjectToEdit(subject); setFormModalOpen(true); };
    const openDeleteModal = (subject: Subject) => { setSubjectToDelete(subject); setDeleteModalOpen(true); };

    const handleSave = async (subjectData: Omit<Subject, 'id'>) => {
        try {
            if (subjectToEdit) {
                const updatedSubject = await updateSubject({ ...subjectToEdit, ...subjectData });
                setSubjects(subjects.map(s => s.id === subjectToEdit.id ? updatedSubject : s));
            } else {
                const newSubject = await createSubject(subjectData);
                setSubjects([newSubject, ...subjects]);
            }
        } catch(err) {
            console.error("Failed to save subject", err);
        } finally {
            setFormModalOpen(false);
        }
    };

    const handleDelete = async () => {
        if (subjectToDelete) {
            try {
                await deleteSubject(subjectToDelete.id);
                setSubjects(subjects.filter(s => s.id !== subjectToDelete.id));
            } catch(err) {
                console.error("Failed to delete subject", err);
            } finally {
                setDeleteModalOpen(false);
                setSubjectToDelete(null);
            }
        }
    };
    
    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {[...Array(ITEMS_PER_PAGE)].map((_, i) => (
                        <div key={i} className="h-64 bg-slate-200 rounded-xl animate-pulse"></div>
                    ))}
                </div>
            );
        }
        if (error) {
            return <div className="text-center p-8 bg-red-50 text-red-700 rounded-lg">{error}</div>;
        }
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {paginatedSubjects.map(subject => (
                    <SubjectCard
                        key={subject.id}
                        subject={subject}
                        onEdit={() => openEditModal(subject)}
                        onDelete={() => openDeleteModal(subject)}
                    />
                ))}
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full">
            <header className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <h2 className="text-3xl font-bold text-slate-800">Matérias</h2>
                <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="relative flex-1 md:flex-initial">
                        <SearchIcon size={20} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        <input
                            type="text"
                            placeholder="Pesquisar matéria..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            className="pl-11 pr-4 py-2.5 w-full md:w-64 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-300 focus:border-primary-500 outline-none transition"
                        />
                    </div>
                    <Button onClick={openAddModal}>
                        <AddIcon size={20} />
                        Adicionar Matéria
                    </Button>
                </div>
            </header>
            
            <main className="flex-1">
               {renderContent()}
            </main>

            <footer className="pt-6">
                <Pagination
                    currentPage={currentPage}
                    totalItems={filteredSubjects.length}
                    itemsPerPage={ITEMS_PER_PAGE}
                    onPageChange={setCurrentPage}
                />
            </footer>

            <SubjectFormModal
                isOpen={isFormModalOpen}
                onClose={() => setFormModalOpen(false)}
                onSave={handleSave}
                subjectToEdit={subjectToEdit}
            />

            <DeleteConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={handleDelete}
                title="Excluir Matéria"
                message={`Tem certeza que deseja excluir a matéria ${subjectToDelete?.name}?`}
            />
        </div>
    );
};

export default SubjectsPage;
