import React, { useState, useMemo, useEffect } from 'react';
import { getTeachers, createTeacher, updateTeacher, deleteTeacher } from '../../lib/api';
import { Teacher } from '../../types';
import { SearchIcon, AddIcon } from '../icons';
import Button from '../ui/Button';
import TeacherCard from '../teachers/TeacherCard';
import Pagination from '../ui/Pagination';
import TeacherFormModal from '../teachers/TeacherFormModal';
import TeacherDetailsModal from '../teachers/TeacherDetailsModal';
import DeleteConfirmationModal from '../ui/DeleteConfirmationModal';

const ITEMS_PER_PAGE = 8;

const TeachersPage: React.FC = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  
  const [isAddEditModalOpen, setAddEditModalOpen] = useState(false);
  const [isDetailsModalOpen, setDetailsModalOpen] = useState(false);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [teacherToEdit, setTeacherToEdit] = useState<Teacher | null>(null);
  const [teacherToDelete, setTeacherToDelete] = useState<Teacher | null>(null);
  
  useEffect(() => {
    const fetchTeachers = async () => {
        try {
            setIsLoading(true);
            const data = await getTeachers();
            setTeachers(data);
        } catch (err) {
            setError("Falha ao buscar os professores.");
        } finally {
            setIsLoading(false);
        }
    };
    fetchTeachers();
  }, []);

  const filteredTeachers = useMemo(() => {
    return teachers.filter(teacher =>
      teacher.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [teachers, searchQuery]);

  const paginatedTeachers = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredTeachers.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredTeachers, currentPage]);

  const openAddModal = () => {
    setTeacherToEdit(null);
    setAddEditModalOpen(true);
  };

  const openEditModal = (teacher: Teacher) => {
    setTeacherToEdit(teacher);
    setAddEditModalOpen(true);
  };
  
  const openDetailsModal = (teacher: Teacher) => {
    setSelectedTeacher(teacher);
    setDetailsModalOpen(true);
  };

  const openDeleteModal = (teacher: Teacher) => {
    setTeacherToDelete(teacher);
    setDeleteModalOpen(true);
  };

  const handleSaveTeacher = async (teacherData: Omit<Teacher, 'id' | 'avatarUrl'>) => {
    try {
        if (teacherToEdit) {
            const updatedTeacherData = { ...teacherToEdit, ...teacherData };
            if (!teacherData.password || teacherData.password.trim() === '') {
                updatedTeacherData.password = teacherToEdit.password;
            }
            const updatedTeacher = await updateTeacher(updatedTeacherData);
            setTeachers(teachers.map(t => (t.id === teacherToEdit.id ? updatedTeacher : t)));
        } else {
            const newTeacher = await createTeacher(teacherData);
            setTeachers([newTeacher, ...teachers]);
        }
    } catch(err) {
        console.error("Failed to save teacher", err);
    }
  };
  
  const handleDeleteConfirm = async () => {
    if (teacherToDelete) {
        try {
            await deleteTeacher(teacherToDelete.id);
            setTeachers(teachers.filter(t => t.id !== teacherToDelete.id));
        } catch (err) {
            console.error("Failed to delete teacher", err);
        } finally {
            setDeleteModalOpen(false);
            setTeacherToDelete(null);
        }
    }
  };
  
  const handleCloseModal = () => {
    setAddEditModalOpen(false);
    setTeacherToEdit(null);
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
            {paginatedTeachers.map(teacher => (
                <TeacherCard 
                    key={teacher.id} 
                    teacher={teacher} 
                    onView={() => openDetailsModal(teacher)}
                    onEdit={() => openEditModal(teacher)}
                    onDelete={() => openDeleteModal(teacher)}
                />
            ))}
        </div>
    );
  };

  return (
    <div className="flex flex-col h-full">
      <header className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h2 className="text-3xl font-bold text-slate-800">Professores</h2>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:flex-initial">
            <SearchIcon size={20} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Pesquisar professor..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="pl-11 pr-4 py-2.5 w-full md:w-64 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-300 focus:border-primary-500 outline-none transition"
            />
          </div>
          <Button onClick={openAddModal}>
            <AddIcon size={20} />
            Adicionar Professor
          </Button>
        </div>
      </header>
      
      <main className="flex-1">
          {renderContent()}
      </main>

      <footer className="pt-6">
        <Pagination
            currentPage={currentPage}
            totalItems={filteredTeachers.length}
            itemsPerPage={ITEMS_PER_PAGE}
            onPageChange={setCurrentPage}
        />
      </footer>
      
      {/* Modals */}
      <TeacherFormModal 
        isOpen={isAddEditModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveTeacher}
        teacherToEdit={teacherToEdit}
      />
      
      <TeacherDetailsModal
        isOpen={isDetailsModalOpen}
        onClose={() => setDetailsModalOpen(false)}
        teacher={selectedTeacher}
      />

      <DeleteConfirmationModal 
        isOpen={isDeleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Tem certeza?"
        message={`Deseja realmente excluir o professor(a) ${teacherToDelete?.name}? Esta ação não pode ser desfeita.`}
      />

    </div>
  );
};

export default TeachersPage;
