import React, { useState, useMemo, useEffect } from 'react';
import { getClasses, createClass, updateClass, deleteClass } from '../../lib/api';
import { Class } from '../../types';
import { SearchIcon, AddIcon, EyeIcon, EditIcon, TrashIcon, FilterIcon, RefreshIcon } from '../icons';
import Button from '../ui/Button';
import Pagination from '../ui/Pagination';
import DeleteConfirmationModal from '../ui/DeleteConfirmationModal';
import ClassFormModal from '../classes/ClassFormModal';
import ClassDetailsModal from '../classes/ClassDetailsModal';
import Select from '../ui/Select';

const ITEMS_PER_PAGE = 7;

const ClassesPage: React.FC = () => {
    const [classes, setClasses] = useState<Class[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    
    const [isFormModalOpen, setFormModalOpen] = useState(false);
    const [isDetailsModalOpen, setDetailsModalOpen] = useState(false);
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    
    const [classToEdit, setClassToEdit] = useState<Class | null>(null);
    const [classToView, setClassToView] = useState<Class | null>(null);
    const [classToDelete, setClassToDelete] = useState<Class | null>(null);

    useEffect(() => {
        const fetchClasses = async () => {
            try {
                setIsLoading(true);
                const data = await getClasses();
                setClasses(data);
            } catch (err) {
                setError("Falha ao buscar as turmas.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchClasses();
    }, []);

    const filteredClasses = useMemo(() => {
        return classes.filter(cls =>
            cls.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [classes, searchQuery]);

    const paginatedClasses = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredClasses.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [filteredClasses, currentPage]);

    const openAddModal = () => { setClassToEdit(null); setFormModalOpen(true); };
    const openEditModal = (cls: Class) => { setClassToEdit(cls); setFormModalOpen(true); };
    const openDetailsModal = (cls: Class) => { setClassToView(cls); setDetailsModalOpen(true); };
    const openDeleteModal = (cls: Class) => { setClassToDelete(cls); setDeleteModalOpen(true); };

    const handleSaveClass = async (classData: Omit<Class, 'id'>) => {
        try {
            if (classToEdit) {
                const updatedClass = await updateClass({ ...classToEdit, ...classData });
                setClasses(classes.map(c => c.id === classToEdit.id ? updatedClass : c));
            } else {
                const newClass = await createClass(classData);
                setClasses([newClass, ...classes]);
            }
        } catch (err) {
            console.error("Failed to save class", err);
        } finally {
            setFormModalOpen(false);
        }
    };

    const handleDeleteConfirm = async () => {
        if (classToDelete) {
            try {
                await deleteClass(classToDelete.id);
                setClasses(classes.filter(s => s.id !== classToDelete.id));
            } catch(err) {
                console.error("Failed to delete class", err);
            } finally {
                setDeleteModalOpen(false);
                setClassToDelete(null);
            }
        }
    };

    const renderTableBody = () => {
        if (isLoading) {
            return [...Array(ITEMS_PER_PAGE)].map((_, i) => (
                <tr key={i}><td colSpan={7} className="p-4"><div className="h-8 bg-slate-200 rounded animate-pulse"></div></td></tr>
            ));
        }
        if (error) {
            return <tr><td colSpan={7} className="text-center p-8 text-red-600">{error}</td></tr>;
        }
        if (paginatedClasses.length === 0) {
            return <tr><td colSpan={7} className="text-center p-8 text-slate-500">Nenhuma turma encontrada.</td></tr>;
        }
        return paginatedClasses.map(cls => (
            <tr key={cls.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-800">{cls.id.split('-').pop()?.padStart(4, '0')}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">{cls.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{cls.year}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{cls.period}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{cls.category}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{cls.studentCount} alunos</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                        <button onClick={() => openDetailsModal(cls)} className="p-2.5 rounded-full bg-primary-600 text-white hover:bg-primary-700"><EyeIcon size={18} variant="Bold"/></button>
                        <button onClick={() => openEditModal(cls)} className="p-2.5 rounded-full bg-primary-600 text-white hover:bg-primary-700"><EditIcon size={18} variant="Bold"/></button>
                        <button onClick={() => openDeleteModal(cls)} className="p-2.5 rounded-full bg-primary-600 text-white hover:bg-primary-700"><TrashIcon size={18} variant="Bold"/></button>
                    </div>
                </td>
            </tr>
        ));
    };
    
    return (
        <div className="flex flex-col h-full">
            <header className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                <h2 className="text-3xl font-bold text-slate-800">Turmas</h2>
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <div className="relative flex-1 md:flex-initial">
                        <SearchIcon size={20} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        <input
                            type="text"
                            placeholder="Pesquisar..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            className="pl-11 pr-4 py-2.5 w-full md:w-56 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-300 focus:border-primary-500 outline-none transition"
                        />
                    </div>
                    <Button onClick={openAddModal}>
                        <AddIcon size={20} />
                        Adicionar Turma
                    </Button>
                </div>
            </header>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 mb-6">
                <div className="flex flex-wrap items-center gap-4">
                    <FilterIcon size={20} className="text-slate-500" />
                    <span className="text-sm font-semibold text-slate-700 mr-2">Filtrar por:</span>
                    <select className="w-full sm:w-auto bg-slate-50 border-slate-200 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300">
                        <option>Ano</option><option>2025</option><option>2024</option>
                    </select>
                    <select className="w-full sm:w-auto bg-slate-50 border-slate-200 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300">
                        <option>Turno</option><option>Manhã</option><option>Tarde</option>
                    </select>
                    <select className="w-full sm:w-auto bg-slate-50 border-slate-200 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300">
                        <option>Categoria</option><option>Infantil</option><option>Fundamental I</option>
                    </select>
                    <button className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800">
                        <RefreshIcon size={16} /> Resetar Filtro
                    </button>
                </div>
            </div>
            
            <main className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead className="bg-slate-50">
                            <tr>
                                {['ID', 'Turma', 'Ano', 'Turno', 'Categoria', 'Qtd. de Alunos', ''].map(h => (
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
                    totalItems={filteredClasses.length}
                    itemsPerPage={ITEMS_PER_PAGE}
                    onPageChange={setCurrentPage}
                />
            </footer>

            {isFormModalOpen && (
                <ClassFormModal 
                    isOpen={isFormModalOpen}
                    onClose={() => setFormModalOpen(false)}
                    onSave={handleSaveClass}
                    classToEdit={classToEdit}
                />
            )}

            {isDetailsModalOpen && (
                 <ClassDetailsModal
                    isOpen={isDetailsModalOpen}
                    onClose={() => setDetailsModalOpen(false)}
                    classData={classToView}
                />
            )}

            <DeleteConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={handleDeleteConfirm}
                title="Excluir Turma"
                message={`Tem certeza que deseja excluir a turma ${classToDelete?.name}? Todos os dados associados serão perdidos.`}
            />
        </div>
    );
};

export default ClassesPage;
