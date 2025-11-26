import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { User } from '../../types';
import { apiUpdateProfile } from '../../lib/api';
import { EditIcon, ImageIcon, EyeIcon, EyeSlashIcon, TrashIcon } from '../icons';
import Button from '../ui/Button';
import Card from '../ui/Card';
import DeleteConfirmationModal from '../ui/DeleteConfirmationModal';

// Helper for phone masking
const maskPhone = (value: string) => {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{5})(\d)/, '$1-$2')
        .replace(/(-\d{4})\d+?$/, '$1');
};

// Helper for date formatting
const formatDisplayDate = (dateString?: string): string => {
    if (!dateString) return 'Não informado';
    const [year, month, day] = dateString.split('-');
    if (year && month && day) {
        return `${day}/${month}/${year}`;
    }
    return dateString; // Fallback
};

// A styled input for this form, matching the project's style guide
const FormInput: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label: string, id: string }> = ({ label, id, ...props }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
        <input id={id} {...props} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-300 disabled:bg-slate-100 disabled:text-slate-500 disabled:cursor-not-allowed" />
    </div>
);

// New reusable component for password inputs with a visibility toggle
const PasswordInput: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label: string, id: string }> = ({ label, id, ...props }) => {
    const [visible, setVisible] = useState(false);
    return (
        <div>
            <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
            <div className="relative">
                <input
                    id={id}
                    {...props}
                    type={visible ? 'text' : 'password'}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-300 disabled:bg-slate-100 disabled:text-slate-500 disabled:cursor-not-allowed"
                />
                <button
                    type="button"
                    onClick={() => setVisible(!visible)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    aria-label={visible ? "Esconder senha" : "Mostrar senha"}
                >
                    {visible ? <EyeSlashIcon size={20} /> : <EyeIcon size={20} />}
                </button>
            </div>
        </div>
    );
};

// A read-only display item for view mode
const ProfileDetail: React.FC<{ label: string; value: string | undefined }> = ({ label, value }) => (
    <div className="bg-slate-50/50 p-3 rounded-lg border border-slate-200">
        <p className="text-xs text-slate-500">{label}</p>
        <p className="text-base font-medium text-slate-800 break-words">{value || 'Não informado'}</p>
    </div>
);


const ProfilePage: React.FC = () => {
    const { user, logout } = useAuth();
    if (!user) return null;

    const [profile, setProfile] = useState<User>(user);
    const [isEditing, setIsEditing] = useState(false);
    const [originalProfile, setOriginalProfile] = useState<User | null>(null);
    const [isSaving, setIsSaving] = useState(false);

    // For password change
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [passwordSuccess, setPasswordSuccess] = useState('');
    
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);

    const handleEdit = () => {
        setOriginalProfile(profile);
        setIsEditing(true);
    };

    const handleCancel = () => {
        if (originalProfile) {
            setProfile(originalProfile);
        }
        setIsEditing(false);
        setOriginalProfile(null);
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            await apiUpdateProfile(profile);
            // In a real app, you would also update the user in AuthContext
            console.log("Saving profile:", profile); 
            setIsEditing(false);
            setOriginalProfile(null);
        } catch (error) {
            console.error("Failed to save profile", error);
            // show error toast
        } finally {
            setIsSaving(false);
        }
    };

    const handlePasswordChange = () => {
        setPasswordError('');
        setPasswordSuccess('');
        
        if (user.password && currentPassword !== user.password) {
            setPasswordError('A senha atual está incorreta.');
            return;
        }
        if (!newPassword || newPassword.length < 6) {
            setPasswordError('A nova senha deve ter pelo menos 6 caracteres.');
            return;
        }
        if (newPassword !== confirmPassword) {
            setPasswordError('As novas senhas não coincidem.');
            return;
        }
        // In a real app, call API to change password
        console.log("Password changed successfully.");
        setPasswordSuccess('Senha alterada com sucesso!');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
    };

    const handleDeleteAccount = () => {
        console.log("Deleting account...");
        setDeleteModalOpen(false);
        logout();
    };
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (name === 'phone') {
            setProfile(prev => ({ ...prev, phone: maskPhone(value) }));
        } else {
            setProfile(prev => ({ ...prev, [name]: value }));
        }
    };

    const roleName = user.role.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());

    return (
        <div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-8">Meu Perfil</h2>
            
            <form onSubmit={handleSave}>
                <Card.Container>
                    <Card.Content>
                        <div className="flex flex-col sm:flex-row items-center gap-6">
                            <div className="relative w-24 h-24">
                                <img src={profile.avatarUrl} alt="Avatar do usuário" className="w-full h-full rounded-full object-cover" />
                                {isEditing && (
                                    <button type="button" className="absolute bottom-0 right-0 p-2 bg-primary-600 text-white rounded-full hover:bg-primary-700">
                                        <ImageIcon size={16} />
                                    </button>
                                )}
                            </div>
                            <div className="text-center sm:text-left flex-1">
                                <h3 className="text-xl font-bold text-slate-800">{profile.name}</h3>
                                <p className="text-sm text-slate-500">{roleName}</p>
                            </div>
                            {!isEditing && (
                                <Button type="button" variant="secondary" onClick={handleEdit}>
                                    <EditIcon size={18}/> Editar Perfil
                                </Button>
                            )}
                        </div>
                    </Card.Content>
                </Card.Container>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <Card.Container>
                        <Card.Header><Card.Title>Dados Pessoais</Card.Title></Card.Header>
                        <Card.Content className="space-y-4">
                            {isEditing ? (
                                <>
                                    <FormInput label="Nome Completo" id="profile-name" name="name" value={profile.name} onChange={handleChange} />
                                    <FormInput label="E-mail" id="profile-email" name="email" value={profile.email} onChange={handleChange} disabled />
                                    <FormInput label="Telefone" id="profile-phone" name="phone" value={profile.phone || ''} onChange={handleChange} placeholder="(00) 00000-0000" />
                                    <FormInput label="Data de Nascimento" id="profile-birthdate" name="birthDate" type="date" value={profile.birthDate || ''} onChange={handleChange} />
                                    <FormInput label="Endereço" id="profile-address" name="address" value={profile.address || ''} onChange={handleChange} placeholder="Rua, N°, Bairro, Cidade - UF" />
                                </>
                            ) : (
                                <>
                                    <ProfileDetail label="Nome Completo" value={profile.name} />
                                    <ProfileDetail label="E-mail" value={profile.email} />
                                    <ProfileDetail label="Telefone" value={profile.phone} />
                                    <ProfileDetail label="Data de Nascimento" value={formatDisplayDate(profile.birthDate)} />
                                    <ProfileDetail label="Endereço" value={profile.address} />
                                </>
                            )}
                        </Card.Content>
                    </Card.Container>
                    
                    <div className="space-y-6">
                        <Card.Container>
                            <Card.Header><Card.Title>Segurança</Card.Title></Card.Header>
                            <Card.Content>
                                <div className="space-y-4">
                                    <PasswordInput label="Senha Atual" id="current-password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
                                    <PasswordInput label="Nova Senha" id="new-password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
                                    <PasswordInput label="Confirmar Nova Senha" id="confirm-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                                    
                                    {passwordError && <p className="text-sm text-red-600">{passwordError}</p>}
                                    {passwordSuccess && <p className="text-sm text-green-600">{passwordSuccess}</p>}
                                    
                                    <div className="flex justify-end">
                                        <Button type="button" variant="secondary" onClick={handlePasswordChange}>Alterar Senha</Button>
                                    </div>
                                </div>
                            </Card.Content>
                        </Card.Container>
                    </div>
                </div>

                {isEditing && (
                    <div className="mt-8 pt-6 border-t border-slate-200 flex justify-end gap-3">
                        <Button type="button" variant="secondary" onClick={handleCancel}>Cancelar</Button>
                        <Button type="submit" disabled={isSaving}>
                            {isSaving ? 'Salvando...' : 'Salvar Alterações'}
                        </Button>
                    </div>
                )}
            </form>

            <Card.Container className="mt-6 border-red-300">
                <Card.Header><Card.Title className="text-red-700">Zona de Perigo</Card.Title></Card.Header>
                <Card.Content className="flex flex-col gap-4 text-center sm:text-left sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="font-semibold text-slate-800">Excluir conta</p>
                        <p className="text-sm text-slate-500">Esta ação é permanente e não pode ser desfeita.</p>
                    </div>
                    <Button className="bg-red-600 hover:bg-red-700 focus:ring-red-500" onClick={() => setDeleteModalOpen(true)}>
                        <TrashIcon size={16}/>
                        Excluir
                    </Button>
                </Card.Content>
            </Card.Container>

            <DeleteConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={handleDeleteAccount}
                title="Excluir sua conta?"
                message="Tem certeza que deseja excluir sua conta? Todos os seus dados serão removidos permanentemente."
            />
        </div>
    );
};

export default ProfilePage;
