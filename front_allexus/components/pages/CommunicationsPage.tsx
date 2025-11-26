import React, { useState, useMemo, useEffect } from 'react';
import { getCommunications, createCommunication, updateCommunication, deleteCommunication } from '../../lib/api';
import { Communication } from '../../types';
import { SearchIcon, AddIcon } from '../icons';
import Button from '../ui/Button';
import Pagination from '../ui/Pagination';
import DeleteConfirmationModal from '../ui/DeleteConfirmationModal';
import CommunicationCard from '../communications/CommunicationCard';
import CommunicationFormModal from '../communications/CommunicationFormModal';

const ITEMS_PER_PAGE = 6;

const CommunicationsPage: React.FC = () => {
    const [communications, setCommunications] = useState<Communication[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    
    const [isFormModalOpen, setFormModalOpen] = useState(false);
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    
    const [commToEdit, setCommToEdit] = useState<Communication | null>(null);
    const [commToDelete, setCommToDelete] = useState<Communication | null>(null);

    useEffect(() => {
        const fetchCommunications = async () => {
            try {
                setIsLoading(true);
                const data = await getCommunications();
                setCommunications(data);
            } catch (err) {
                setError("Falha ao buscar os comunicados.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchCommunications();
    }, []);

    const filteredComms = useMemo(() => {
        return communications.filter(comm =>
            comm.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            comm.message.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [communications, searchQuery]);

    const paginatedComms = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredComms.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [filteredComms, currentPage]);

    const openAddModal = () => { setCommToEdit(null); setFormModalOpen(true); };
    const openEditModal = (comm: Communication) => { setCommToEdit(comm); setFormModalOpen(true); };
    const openDeleteModal = (comm: Communication) => { setCommToDelete(comm); setDeleteModalOpen(true); };

    const handleSave = async (commData: Omit<Communication, 'id' | 'senderName' | 'senderAvatar' | 'senderInfo' | 'date'>) => {
        try {
            if (commToEdit) {
                const updatedComm = await updateCommunication({ ...commToEdit, ...commData });
                setCommunications(communications.map(c => c.id === commToEdit.id ? updatedComm : c));
            } else {
                const newComm = await createCommunication(commData);
                setCommunications([newComm, ...communications]);
            }
        } catch (err) {
            console.error("Failed to save communication", err);
        } finally {
            setFormModalOpen(false);
        }
    };

    const handleDelete = async () => {
        if (commToDelete) {
            try {
                await deleteCommunication(commToDelete.id);
                setCommunications(communications.filter(c => c.id !== commToDelete.id));
            } catch (err) {
                console.error("Failed to delete communication", err);
            } finally {
                setDeleteModalOpen(false);
                setCommToDelete(null);
            }
        }
    };
    
    const renderContent = () => {
        if (isLoading) {
            return (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(ITEMS_PER_PAGE)].map((_, i) => (
                        <div key={i} className="h-48 bg-slate-200 rounded-xl animate-pulse"></div>
                    ))}
                </div>
            );
        }
        if (error) {
            return <div className="text-center p-8 bg-red-50 text-red-700 rounded-lg">{error}</div>;
        }
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedComms.map(comm => (
                    <CommunicationCard
                        key={comm.id}
                        communication={comm}
                        onEdit={() => openEditModal(comm)}
                        onDelete={() => openDeleteModal(comm)}
                    />
                ))}
            </div>
        );
    }
    
    return (
        <div className="flex flex-col h-full">
            <header className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <h2 className="text-3xl font-bold text-slate-800">Comunicados</h2>
                <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="relative flex-1 md:flex-initial">
                        <SearchIcon size={20} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        <input
                            type="text"
                            placeholder="Pesquisar comunicado..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            className="pl-11 pr-4 py-2.5 w-full md:w-64 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-300 focus:border-primary-500 outline-none transition"
                        />
                    </div>
                    <Button onClick={openAddModal}>
                        <AddIcon size={20} />
                        Criar Comunicado
                    </Button>
                </div>
            </header>
            
            <main className="flex-1">
                {renderContent()}
            </main>

            <footer className="pt-6">
                <Pagination
                    currentPage={currentPage}
                    totalItems={filteredComms.length}
                    itemsPerPage={ITEMS_PER_PAGE}
                    onPageChange={setCurrentPage}
                />
            </footer>

            <CommunicationFormModal
                isOpen={isFormModalOpen}
                onClose={() => setFormModalOpen(false)}
                onSave={handleSave}
                communicationToEdit={commToEdit}
            />

            <DeleteConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={handleDelete}
                title="Excluir Comunicado"
                message={`Tem certeza que deseja excluir o comunicado "${commToDelete?.title}"?`}
            />
        </div>
    );
};

export default CommunicationsPage;
