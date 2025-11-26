import React, { useState, useMemo, useEffect } from 'react';
import { getStudents, createStudent, updateStudent, deleteStudent } from '../../lib/api';
import { MOCK_CLASSES_DETAILED, MOCK_GRADES, MOCK_ATTENDANCE, MOCK_SUBJECTS } from '../../lib/mockData';
import { Student } from '../../types';
import { SearchIcon, AddIcon, EyeIcon, EditIcon, TrashIcon } from '../icons';
import Button from '../ui/Button';
import Pagination from '../ui/Pagination';
import StudentFormModal from '../students/StudentFormModal';
import StudentDetailsModal from '../students/StudentDetailsModal';
import DeleteConfirmationModal from '../ui/DeleteConfirmationModal';
import ReportCardModal from '../students/ReportCardModal';
import AddGradesModal from '../students/AddGradesModal';
import AttendanceModal from '../students/AttendanceModal';

const ITEMS_PER_PAGE = 7;

const StudentsPage: React.FC = () => {
    const [students, setStudents] = useState<Student[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    
    const [isAddEditModalOpen, setAddEditModalOpen] = useState(false);
    const [isDetailsModalOpen, setDetailsModalOpen] = useState(false);
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [isReportCardModalOpen, setReportCardModalOpen] = useState(false);
    const [isAttendanceModalOpen, setAttendanceModalOpen] = useState(false);
    const [isAddGradesModalOpen, setAddGradesModalOpen] = useState(false);
    
    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
    const [studentToEdit, setStudentToEdit] = useState<Student | null>(null);
    const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                setIsLoading(true);
                const data = await getStudents();
                setStudents(data);
            } catch (err) {
                setError("Falha ao buscar os alunos. Tente novamente mais tarde.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchStudents();
    }, []);

    const filteredStudents = useMemo(() => {
        return students.filter(student =>
            student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            student.cpf.toLowerCase().includes(searchQuery.toLowerCase()) ||
            student.id.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [students, searchQuery]);

    const paginatedStudents = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredStudents.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [filteredStudents, currentPage]);
    
    const openAddModal = () => { setStudentToEdit(null); setAddEditModalOpen(true); };
    const openEditModal = (student: Student) => { setStudentToEdit(student); setAddEditModalOpen(true); };
    const openDeleteModal = (student: Student) => { setStudentToDelete(student); setDeleteModalOpen(true); };

    const openDetailsModal = (student: Student) => { 
        setSelectedStudent(student); 
        setDetailsModalOpen(true); 
    };

    const openReportCard = () => {
        setDetailsModalOpen(false);
        setReportCardModalOpen(true);
    };

    const openAttendance = () => {
        setDetailsModalOpen(false);
        setAttendanceModalOpen(true);
    };

    const handleSaveStudent = async (studentData: Omit<Student, 'id' | 'avatarUrl' | 'status'>) => {
        try {
            if (studentToEdit) {
                const updatedStudent = await updateStudent({ ...studentToEdit, ...studentData });
                setStudents(students.map(s => s.id === studentToEdit.id ? updatedStudent : s));
            } else {
                const newStudent = await createStudent(studentData);
                setStudents([newStudent, ...students]);
            }
        } catch (err) {
            console.error("Failed to save student", err);
        }
    };
    
    const handleCloseModal = () => {
        setAddEditModalOpen(false);
        setStudentToEdit(null);
    }

    const handleDeleteConfirm = async () => {
        if (studentToDelete) {
            try {
                await deleteStudent(studentToDelete.id);
                setStudents(students.filter(s => s.id !== studentToDelete.id));
            } catch(err) {
                console.error("Failed to delete student", err);
            } finally {
                setDeleteModalOpen(false);
                setStudentToDelete(null);
            }
        }
    };

    const formatDate = (dateString: string) => {
        if (!dateString) return 'N/A';
        const [year, month, day] = dateString.split('-');
        const date = new Date(dateString);
         // Adding a day to compensate for timezone issues that might push the date back
        date.setDate(date.getDate() + 1);
        return `${day} de ${date.toLocaleString('pt-BR', { month: 'long' })} de ${year}`;
    };

    const getClassName = (classId: string) => MOCK_CLASSES_DETAILED.find(c => c.id === classId)?.name || 'N/A';

    const renderTableBody = () => {
        if (isLoading) {
            return [...Array(ITEMS_PER_PAGE)].map((_, i) => (
                <tr key={i}><td colSpan={7} className="p-4"><div className="h-8 bg-slate-200 rounded animate-pulse"></div></td></tr>
            ));
        }
        if (error) {
            return <tr><td colSpan={7} className="text-center p-8 text-red-600">{error}</td></tr>;
        }
        if (paginatedStudents.length === 0) {
            return <tr><td colSpan={7} className="text-center p-8 text-slate-500">Nenhum aluno encontrado.</td></tr>;
        }
        return paginatedStudents.map(student => (
            <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-800">{student.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">
                    <div className="flex items-center">
                        {student.name}
                        {student.status === 'pending' && <span className="ml-2 w-3 h-3 bg-red-500 rounded-full" title="Pendência"></span>}
                    </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{student.cpf}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{student.shift}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{getClassName(student.classId)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{formatDate(student.birthDate)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                        <button onClick={() => openDetailsModal(student)} className="p-2 rounded-full text-slate-500 hover:bg-slate-200 hover:text-slate-800"><EyeIcon size={18}/></button>
                        <button onClick={() => openEditModal(student)} className="p-2 rounded-full text-slate-500 hover:bg-slate-200 hover:text-slate-800"><EditIcon size={18}/></button>
                        <button onClick={() => openDeleteModal(student)} className="p-2 rounded-full text-slate-500 hover:bg-slate-200 hover:text-slate-800"><TrashIcon size={18}/></button>
                    </div>
                </td>
            </tr>
        ));
    };
    
    return (
        <div className="flex flex-col h-full">
            <header className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                 <h2 className="text-3xl font-bold text-slate-800">Alunos</h2>
                 <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="relative flex-1 md:flex-initial">
                        <SearchIcon size={20} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        <input
                            type="text"
                            placeholder="Pesquisar aluno..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            className="pl-11 pr-4 py-2.5 w-full md:w-64 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-300 focus:border-primary-500 outline-none transition"
                        />
                    </div>
                    <Button onClick={openAddModal}>
                        <AddIcon size={20} />
                        Adicionar Aluno
                    </Button>
                 </div>
            </header>
            
            <main className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead className="bg-slate-50">
                            <tr>
                                {['ID', 'Nome', 'CPF', 'Turno', 'Turma', 'Nascimento', ''].map(h => (
                                    <th key={h} className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                           {renderTableBody()}
                        </tbody>
                    </table>
                </div>
            </main>
            
            <footer className="pt-6">
                 <Pagination
                    currentPage={currentPage}
                    totalItems={filteredStudents.length}
                    itemsPerPage={ITEMS_PER_PAGE}
                    onPageChange={setCurrentPage}
                />
            </footer>

            {/* Modals */}
            <StudentFormModal 
                isOpen={isAddEditModalOpen}
                onClose={handleCloseModal}
                onSave={handleSaveStudent}
                studentToEdit={studentToEdit}
            />

            <StudentDetailsModal
                isOpen={isDetailsModalOpen}
                onClose={() => setDetailsModalOpen(false)}
                student={selectedStudent}
                onOpenReportCard={openReportCard}
                onOpenAttendance={openAttendance}
            />

            <ReportCardModal
                isOpen={isReportCardModalOpen}
                onClose={() => setReportCardModalOpen(false)}
                student={selectedStudent}
                grades={MOCK_GRADES}
                onOpenAddGrades={() => {
                    setReportCardModalOpen(false);
                    setAddGradesModalOpen(true);
                }}
            />

            <AttendanceModal
                isOpen={isAttendanceModalOpen}
                onClose={() => setAttendanceModalOpen(false)}
                student={selectedStudent}
                attendance={MOCK_ATTENDANCE}
            />
             
            <AddGradesModal
                isOpen={isAddGradesModalOpen}
                onClose={() => setAddGradesModalOpen(false)}
                onSave={(grades) => console.log(grades)}
                subjects={MOCK_SUBJECTS}
                grades={MOCK_GRADES}
            />

            <DeleteConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={handleDeleteConfirm}
                title="Excluir Aluno"
                message={`Tem certeza que deseja excluir ${studentToDelete?.name}? Todos os dados serão perdidos.`}
            />
        </div>
    );
};

export default StudentsPage;
