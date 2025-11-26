import React, { useState, useEffect } from 'react';
import { getTenants, createTenant, updateTenant, deleteTenant } from '../../lib/api';
import Card from '../ui/Card';
import Table from '../ui/Table';
import Button from '../ui/Button';
import { Tenant } from '../../types';
import { AddIcon, EyeIcon, EditIcon, TrashIcon } from '../icons';
import TenantFormModal from '../tenants/TenantFormModal';
import TenantDetailsModal from '../tenants/TenantDetailsModal';
import DeleteConfirmationModal from '../ui/DeleteConfirmationModal';
import Pagination from '../ui/Pagination';

const ITEMS_PER_PAGE = 8;

const TenantsPage: React.FC = () => {
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [isFormModalOpen, setFormModalOpen] = useState(false);
  const [isDetailsModalOpen, setDetailsModalOpen] = useState(false);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);

  const [tenantToEdit, setTenantToEdit] = useState<Tenant | null>(null);
  const [tenantToView, setTenantToView] = useState<Tenant | null>(null);
  const [tenantToDelete, setTenantToDelete] = useState<Tenant | null>(null);
  
  useEffect(() => {
    const fetchTenants = async () => {
        try {
            setIsLoading(true);
            const data = await getTenants();
            setTenants(data);
        } catch (err) {
            setError("Falha ao buscar as escolas. Tente novamente mais tarde.");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };
    fetchTenants();
  }, []);

  const paginatedTenants = tenants.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const openAddModal = () => {
    setTenantToEdit(null);
    setFormModalOpen(true);
  };

  const openEditModal = (tenant: Tenant) => {
    setTenantToEdit(tenant);
    setFormModalOpen(true);
  };

  const openDetailsModal = (tenant: Tenant) => {
    setTenantToView(tenant);
    setDetailsModalOpen(true);
  };

  const openDeleteModal = (tenant: Tenant) => {
    setTenantToDelete(tenant);
    setDeleteModalOpen(true);
  };

  const handleSaveTenant = async (tenantData: Omit<Tenant, 'id' | 'createdAt' | 'plan' | 'lastAccess'>) => {
    try {
        if (tenantToEdit) {
            const updatedData = { ...tenantToEdit, ...tenantData };
            if (!tenantData.password || tenantData.password.trim() === '') {
                updatedData.password = tenantToEdit.password;
            }
            const updatedTenant = await updateTenant(updatedData);
            setTenants(tenants.map(t => t.id === tenantToEdit.id ? updatedTenant : t));
        } else {
            const newTenant = await createTenant(tenantData);
            setTenants([newTenant, ...tenants]);
        }
    } catch (err) {
        console.error("Failed to save tenant", err);
        // Here you would show an error toast to the user
    }
  };

  const handleDeleteConfirm = async () => {
    if (tenantToDelete) {
        try {
            await deleteTenant(tenantToDelete.id);
            setTenants(tenants.filter(t => t.id !== tenantToDelete.id));
        } catch(err) {
            console.error("Failed to delete tenant", err);
        } finally {
            setDeleteModalOpen(false);
            setTenantToDelete(null);
        }
    }
  };

  const columns = [
    { header: 'Nome da Escola', accessor: 'name' as const },
    { header: 'CNPJ', accessor: 'cnpj' as const },
    { header: 'Endereço', accessor: 'address' as const },
    {
      header: 'Status',
      accessor: 'status' as const,
      cell: (item: Tenant) => (
         <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${item.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-800'}`}>
            {item.status === 'active' ? 'Ativo' : 'Inativo'}
         </span>
      )
    },
    {
      header: 'Ações',
      accessor: 'id' as const,
      cell: (item: Tenant) => (
        <div className="flex items-center space-x-2">
          <button onClick={() => openDetailsModal(item)} className="p-2 rounded-full text-slate-500 hover:bg-slate-200 hover:text-slate-800"><EyeIcon size={18}/></button>
          <button onClick={() => openEditModal(item)} className="p-2 rounded-full text-slate-500 hover:bg-slate-200 hover:text-slate-800"><EditIcon size={18}/></button>
          <button onClick={() => openDeleteModal(item)} className="p-2 rounded-full text-slate-500 hover:bg-slate-200 hover:text-slate-800"><TrashIcon size={18}/></button>
        </div>
      ),
    },
  ];

  const TenantCardView: React.FC<{ tenant: Tenant }> = ({ tenant }) => (
    <div className="bg-white rounded-lg shadow border p-4 space-y-3 flex flex-col">
        <div>
            <div className="flex justify-between items-start">
                <h3 className="font-bold text-slate-800 pr-2">{tenant.name}</h3>
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${tenant.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-800'}`}>
                    {tenant.status === 'active' ? 'Ativo' : 'Inativo'}
                </span>
            </div>
            <p className="text-sm text-slate-500">{tenant.cnpj}</p>
        </div>
        <div className="flex-grow">
            <p className="text-xs text-slate-500 line-clamp-2">{tenant.address}</p>
        </div>
        <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-100 mt-2">
            <button onClick={() => openDetailsModal(tenant)} className="p-2 rounded-full text-slate-500 hover:bg-slate-100"><EyeIcon size={18}/></button>
            <button onClick={() => openEditModal(tenant)} className="p-2 rounded-full text-slate-500 hover:bg-slate-100"><EditIcon size={18}/></button>
            <button onClick={() => openDeleteModal(tenant)} className="p-2 rounded-full text-slate-500 hover:bg-slate-100"><TrashIcon size={18}/></button>
        </div>
    </div>
  );
  
  const renderContent = () => {
      if (isLoading) {
        return (
            <div className="grid grid-cols-1 lg:grid-cols-1 gap-4">
                {[...Array(ITEMS_PER_PAGE)].map((_, i) => (
                    <div key={i} className="h-16 bg-slate-200 rounded-lg animate-pulse"></div>
                ))}
            </div>
        );
      }
      if (error) {
          return <div className="text-center p-8 bg-red-50 text-red-700 rounded-lg">{error}</div>
      }
      return (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
                {paginatedTenants.map(tenant => <TenantCardView key={tenant.id} tenant={tenant} />)}
            </div>
            <Card.Container className="hidden lg:block">
                <Card.Content className="p-0">
                <Table columns={columns} data={paginatedTenants} />
                </Card.Content>
            </Card.Container>
          </>
      );
  }

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-800">Gerenciamento de Escolas</h2>
        <Button onClick={openAddModal}>
            <AddIcon size={20} />
            Nova Escola
        </Button>
      </div>
      
      {renderContent()}
      
      <div className="mt-6">
        <Pagination
            currentPage={currentPage}
            totalItems={tenants.length}
            itemsPerPage={ITEMS_PER_PAGE}
            onPageChange={setCurrentPage}
        />
      </div>

      {isFormModalOpen && (
        <TenantFormModal
          isOpen={isFormModalOpen}
          onClose={() => setFormModalOpen(false)}
          onSave={handleSaveTenant}
          tenantToEdit={tenantToEdit}
        />
      )}

      {isDetailsModalOpen && (
        <TenantDetailsModal
          isOpen={isDetailsModalOpen}
          onClose={() => setDetailsModalOpen(false)}
          tenant={tenantToView}
        />
      )}

      {isDeleteModalOpen && (
        <DeleteConfirmationModal
          isOpen={isDeleteModalOpen}
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={handleDeleteConfirm}
          title="Excluir Escola"
          message={`Tem certeza que deseja excluir a escola ${tenantToDelete?.name}? Esta ação não pode ser desfeita.`}
        />
      )}
    </div>
  );
};

export default TenantsPage;
