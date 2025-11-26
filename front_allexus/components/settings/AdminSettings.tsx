import React, { useState, useEffect } from 'react';
import { getAdminSettings, updateAdminSettings } from '../../lib/api';
import { SchoolSettings } from '../../types';
import Button from '../ui/Button';
import DeleteConfirmationModal from '../ui/DeleteConfirmationModal'; // Reusing for confirmation

const SettingsInput: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label: string }> = ({ label, ...props }) => (
    <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
        <input 
            {...props} 
            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-300 disabled:bg-slate-100 disabled:text-slate-500 disabled:cursor-not-allowed" 
        />
    </div>
);

const AdminSettings: React.FC = () => {
    const [settings, setSettings] = useState<SchoolSettings | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isSaving, setIsSaving] = useState(false);
    const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                setIsLoading(true);
                const data = await getAdminSettings();
                setSettings(data);
            } catch (err) {
                setError("Falha ao carregar as configurações.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchSettings();
    }, []);

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        setConfirmModalOpen(true);
    };

    const handleConfirmSave = async () => {
        if (!settings) return;
        setIsSaving(true);
        setConfirmModalOpen(false);
        try {
            await updateAdminSettings(settings);
            // Show success toast in a real app
            console.log("Settings saved:", settings);
        } catch (err) {
            // Show error toast
            console.error("Failed to save settings", err);
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return <div className="p-6 bg-white rounded-lg"><div className="h-64 bg-slate-200 rounded-lg animate-pulse"></div></div>
    }
    
    if (error || !settings) {
         return <div className="text-center p-8 bg-red-50 text-red-700 rounded-lg">{error || "Configurações não encontradas."}</div>
    }

    return (
        <div>
            <h2 className="text-3xl font-bold text-slate-800 mb-8">Configurações da Escola</h2>
            <form onSubmit={handleSave} className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Coluna 1: Informações da Escola */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-semibold text-slate-800 border-b pb-2">Informações da Escola</h3>
                        <SettingsInput 
                            label="Níveis de Ensino"
                            type="text"
                            value={settings.educationLevels.join(', ')}
                            onChange={(e) => setSettings(prev => prev ? {...prev, educationLevels: e.target.value.split(', ')} : null)}
                            placeholder="Infantil, Fundamental I, etc."
                        />
                        <SettingsInput 
                            label="Turnos de Funcionamento"
                            type="text"
                            value={settings.shifts.join(', ')}
                            onChange={(e) => setSettings(prev => prev ? {...prev, shifts: e.target.value.split(', ')}: null)}
                            placeholder="Manhã, Tarde, etc."
                        />
                        <SettingsInput 
                            label="Valor Inicial da Mensalidade"
                            type="number"
                            value={settings.initialFee}
                            onChange={(e) => setSettings(prev => prev ? {...prev, initialFee: parseFloat(e.target.value)} : null)}
                        />
                    </div>
                    
                    {/* Coluna 2: Informações de Login */}
                    <div className="space-y-6">
                         <h3 className="text-lg font-semibold text-slate-800 border-b pb-2">Informações de Login</h3>
                         <SettingsInput 
                            label="Email"
                            type="email"
                            value={settings.loginEmail}
                            onChange={(e) => setSettings(prev => prev ? {...prev, loginEmail: e.target.value} : null)}
                            disabled
                         />
                         <SettingsInput 
                            label="Usuário"
                            type="text"
                            value={settings.loginUser}
                            onChange={(e) => setSettings(prev => prev ? {...prev, loginUser: e.target.value} : null)}
                            disabled
                         />
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200 flex justify-end">
                    <Button type="submit" disabled={isSaving}>
                        {isSaving ? "Salvando..." : "Salvar Mudanças"}
                    </Button>
                </div>
            </form>

            <DeleteConfirmationModal
                isOpen={isConfirmModalOpen}
                onClose={() => setConfirmModalOpen(false)}
                onConfirm={handleConfirmSave}
                title="Tem certeza?"
                message="Você deseja salvar as mudanças feitas nas configurações?"
            />
        </div>
    );
};

export default AdminSettings;
