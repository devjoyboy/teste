import React from 'react';
import Button from '../ui/Button';

const SuperAdminSettings: React.FC = () => {
    
    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Saving global settings...");
        // In a real app, this would trigger an API call and show a success notification.
    };
    
    return (
        <div>
            <h2 className="text-3xl font-bold text-slate-800 mb-8">Configurações Globais</h2>
            <form onSubmit={handleSave}>
                
                {/* All setting components have been removed as requested. */}

                <div className="mt-8 pt-6 border-t border-slate-200 flex justify-end">
                    <Button type="submit">Salvar Configurações Globais</Button>
                </div>
            </form>
        </div>
    );
};

export default SuperAdminSettings;
