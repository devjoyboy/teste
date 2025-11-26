import React, { useState, useEffect } from 'react';
import { Student, Responsible } from '../../types';
import { MOCK_CLASSES_DETAILED, MOCK_RESPONSIBLES } from '../../lib/mockData';
import { CloseIcon, ArrowRightIcon, ArrowLeftIcon, TickCircleIcon, UserAddIcon, EditIcon, DocumentUploadIcon, AddIcon, TrashIcon, LinkIcon } from '../icons';
import Button from '../ui/Button';
import SelectClassModal from './SelectClassModal';
import ResponsibleFormModal from './ResponsibleFormModal';

interface StudentFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (student: Omit<Student, 'id' | 'avatarUrl' | 'status'>) => void;
  studentToEdit: Student | null;
}

const initialFormData: Omit<Student, 'id' | 'avatarUrl' | 'status'> = {
  name: '', cpf: '', birthDate: '', gender: 'Feminino', bloodType: '', observations: '',
  educationCategory: 'Infantil', shift: 'Manhã', classId: '', responsibles: [], paymentDueDate: 10,
};

const WizardInput = (props: React.InputHTMLAttributes<HTMLInputElement> & { label: string, id: string }) => (
  <div>
    <label htmlFor={props.id} className="block text-sm font-medium text-primary-700 mb-1.5">{props.label}</label>
    <input {...props} className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-300 transition" />
  </div>
);

const WizardSelect = (props: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string, id: string, children: React.ReactNode }) => (
  <div>
    <label htmlFor={props.id} className="block text-sm font-medium text-primary-700 mb-1.5">{props.label}</label>
    <select {...props} className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-300 transition">
      {props.children}
    </select>
  </div>
);

const StudentFormModal: React.FC<StudentFormModalProps> = ({ isOpen, onClose, onSave, studentToEdit }) => {
    const [step, setStep] = useState<number | 'success'>(1);
    const [formData, setFormData] = useState(initialFormData);
    const [isClassModalOpen, setClassModalOpen] = useState(false);
    const [isResponsibleModalOpen, setResponsibleModalOpen] = useState(false);

    const resetForm = () => {
        setStep(1);
        setFormData(initialFormData);
    };

    useEffect(() => {
        if (isOpen) {
            if (studentToEdit) {
                setFormData(studentToEdit);
                setStep(1);
            } else {
                resetForm();
            }
        }
    }, [isOpen, studentToEdit]);

    // FIX: The `step` state is of type `number | 'success'`. Performing arithmetic operations on a string is not allowed. Added a type check to ensure `prev` is a number before incrementing.
    const handleNext = () => {
        setStep(prev => {
            if (typeof prev === 'number') {
                return prev + 1;
            }
            return prev;
        });
    };
    // FIX: The `step` state is of type `number | 'success'`. Performing arithmetic operations on a string is not allowed. Added a type check to ensure `prev` is a number before decrementing.
    const handleBack = () => {
        setStep(prev => {
            if (typeof prev === 'number') {
                return prev - 1;
            }
            return prev;
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
        setStep('success');
    };

    const handleClose = () => {
        resetForm();
        onClose();
    };

    if (!isOpen) return null;

    const steps = [
        { num: 1, title: "Dados Pessoais" },
        { num: 2, title: "Informações Escolares" },
        { num: 3, title: "Responsáveis e Financeiro" },
    ];

    const currentStepDetails = typeof step === 'number' ? steps[step - 1] : null;
    // FIX: The `step` variable can be a string ('success'), which is not a valid array index. Added a type check to ensure `step` is a number before attempting to access the array.
    const CurrentStepComponent = typeof step === 'number' && currentStepDetails ? [Step1, Step2, Step3][step - 1] : null;

    return (
        <>
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={handleClose}>
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl mx-4 transform transition-all max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                {step !== 'success' && CurrentStepComponent && currentStepDetails ? (
                    <form onSubmit={handleSubmit} className="flex flex-col h-full">
                        <header className="p-6">
                            <div className="flex justify-between items-start mb-1">
                                <h3 className="text-xl font-bold text-slate-800">{studentToEdit ? 'Editar Aluno' : 'Adicionar Aluno'}</h3>
                                <button type="button" onClick={handleClose} className="text-slate-400 hover:text-slate-700">
                                    <CloseIcon size={24} variant="Bold" />
                                </button>
                            </div>
                            <p className="text-sm text-slate-500">Etapa {currentStepDetails.num} de {steps.length}: {currentStepDetails.title}</p>
                        </header>

                        <main className="p-6 border-y border-slate-200 flex-1 overflow-y-auto">
                            <CurrentStepComponent
                                formData={formData}
                                setFormData={setFormData}
                                studentToEdit={studentToEdit}
                                onOpenClassModal={() => setClassModalOpen(true)}
                                onOpenResponsibleModal={() => setResponsibleModalOpen(true)}
                            />
                        </main>

                        <footer className="flex justify-between items-center p-4 bg-slate-50 rounded-b-2xl">
                            <Button type="button" variant="ghost" onClick={handleBack} disabled={step === 1}>
                                <ArrowLeftIcon size={16} /> Voltar
                            </Button>
                            {step < steps.length ? (
                                <Button type="button" onClick={handleNext}>
                                    Próximo <ArrowRightIcon size={16} />
                                </Button>
                            ) : (
                                <Button type="submit">
                                    {studentToEdit ? <EditIcon size={18} /> : <UserAddIcon size={18} />}
                                    {studentToEdit ? 'Salvar Alterações' : 'Adicionar Aluno'}
                                </Button>
                            )}
                        </footer>
                    </form>
                ) : (
                    <SuccessStep formData={formData} onAddAnother={resetForm} onClose={handleClose} isEditing={!!studentToEdit} />
                )}
            </div>
        </div>
        <SelectClassModal 
            isOpen={isClassModalOpen}
            onClose={() => setClassModalOpen(false)}
            classes={MOCK_CLASSES_DETAILED}
            onSave={(classId) => {
                setFormData(prev => ({...prev, classId}));
                setClassModalOpen(false);
            }}
        />
        <ResponsibleFormModal
            isOpen={isResponsibleModalOpen}
            onClose={() => setResponsibleModalOpen(false)}
            onSave={(responsible) => {
                // Mocking adding a responsible. In a real app, you'd handle this more robustly.
                 const newResponsible: Responsible = { ...responsible, id: `resp-${Date.now()}`};
                 setFormData(prev => ({...prev, responsibles: [...prev.responsibles, newResponsible]}));
                setResponsibleModalOpen(false);
            }}
        />
        </>
    );
};

// --- WIZARD STEPS ---

const Step1 = ({ formData, setFormData, studentToEdit }: any) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev: Student) => ({ ...prev, [name]: value }));
    };
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-8">
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
                <div className="sm:col-span-2">
                    <WizardInput label="Nome Completo *" id="name" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div><WizardInput label="CPF" id="cpf" name="cpf" value={formData.cpf} onChange={handleChange} /></div>
                <div><WizardInput label="Data de Nascimento" id="birthDate" name="birthDate" type="date" value={formData.birthDate} onChange={handleChange} /></div>
                <div>
                    <WizardSelect label="Gênero" id="gender" name="gender" value={formData.gender} onChange={handleChange}>
                        <option>Feminino</option><option>Masculino</option>
                    </WizardSelect>
                </div>
                <div><WizardInput label="Tipo Sanguíneo" id="bloodType" name="bloodType" value={formData.bloodType} onChange={handleChange} /></div>
                <div className="sm:col-span-2">
                    <label htmlFor="observations" className="block text-sm font-medium text-primary-700 mb-1.5">Observações</label>
                    <textarea id="observations" name="observations" rows={5} value={formData.observations} onChange={handleChange} className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-300 transition" placeholder="Restrição alimentar, condição especial, etc."></textarea>
                </div>
            </div>
            <div className="lg:col-span-1 mt-6 lg:mt-0">
                <label className="block text-sm font-medium text-primary-700 mb-1.5">Foto do Aluno</label>
                <div className="flex flex-col items-center justify-center p-4 h-full bg-slate-50 rounded-lg border-2 border-dashed border-slate-300 text-center">
                    <div className="w-24 h-24 rounded-full bg-slate-200 mb-4 flex items-center justify-center">
                        {studentToEdit?.avatarUrl ? <img src={studentToEdit.avatarUrl} className="w-full h-full rounded-full object-cover"/> : <DocumentUploadIcon size={40} className="text-slate-400"/>}
                    </div>
                    <p className="text-sm font-semibold text-slate-700 mb-1">Adicione uma foto *</p>
                    <p className="text-xs text-slate-500 mb-3">Arraste e solte ou clique</p>
                    <Button variant="secondary" type="button" className="text-sm">{studentToEdit ? 'Alterar Foto' : 'Procurar'}</Button>
                </div>
            </div>
        </div>
    );
};

const Step2 = ({ formData, setFormData, onOpenClassModal }: any) => {
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev: Student) => ({ ...prev, [name]: value }));
    };
    const getClassName = (classId: string) => MOCK_CLASSES_DETAILED.find(c => c.id === classId)?.name || 'Selecionar Turma';

    return (
         <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                <WizardSelect label="Categoria de Ensino" id="educationCategory" name="educationCategory" value={formData.educationCategory} onChange={handleChange}>
                    <option>Infantil</option><option>Fundamental I</option>
                </WizardSelect>
                <WizardSelect label="Turno" id="shift" name="shift" value={formData.shift} onChange={handleChange}>
                    <option>Manhã</option><option>Tarde</option><option>Noite</option>
                </WizardSelect>
                <div>
                    <label className="block text-sm font-medium text-primary-700 mb-1.5">Turma</label>
                    <div className="flex">
                        <div className="flex-1 px-3.5 py-2.5 border border-slate-300 rounded-l-lg bg-slate-50 text-sm text-slate-600 truncate">
                           {getClassName(formData.classId)}
                        </div>
                        <button type="button" onClick={onOpenClassModal} className="px-4 bg-primary-600 text-white rounded-r-lg hover:bg-primary-700 flex items-center justify-center"><AddIcon size={20}/></button>
                    </div>
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-primary-700 mb-1.5">Histórico Escolar</label>
                <div className="flex items-center p-2 border border-slate-200 bg-slate-50 rounded-md">
                    <LinkIcon className="text-slate-500 mr-3 flex-shrink-0" size={20}/>
                    <span className="text-sm text-slate-700 font-medium flex-1 truncate">historico-escolar-2023.pdf</span>
                    <button type="button" className="p-1 text-slate-500 hover:text-red-600 ml-2"><TrashIcon size={16}/></button>
                </div>
                <Button variant="secondary" type="button" className="mt-2 text-sm">
                    <DocumentUploadIcon size={16} className="mr-2" /> Anexar Outro
                </Button>
            </div>
         </div>
    );
};

const Step3 = ({ formData, setFormData, onOpenResponsibleModal }: any) => {
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev: Student) => ({ ...prev, [name]: value }));
    };
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {formData.responsibles.map((resp: Responsible) => (
                <div key={resp.id}>
                  <label className="block text-sm font-medium text-primary-700 mb-1.5">{resp.relationship || 'Responsável'}</label>
                   <div className="flex-1 px-3.5 py-2.5 border border-slate-300 rounded-lg bg-slate-50 text-sm text-slate-600 truncate">
                      {resp.name}
                    </div>
                </div>
              ))}
               <div>
                  <label className="block text-sm font-medium text-primary-700 mb-1.5">Adicionar Responsável</label>
                  <div className="flex">
                    <div className="flex-1 px-3.5 py-2.5 border border-slate-300 rounded-l-lg bg-slate-50 text-sm text-slate-400 truncate">
                        Novo responsável...
                    </div>
                    <button type="button" onClick={onOpenResponsibleModal} className="px-4 bg-primary-600 text-white rounded-r-lg hover:bg-primary-700 flex items-center justify-center"><AddIcon size={20}/></button>
                  </div>
                </div>
            </div>
            <div>
                 <WizardSelect label="Vencimento da Mensalidade" id="paymentDueDate" name="paymentDueDate" value={formData.paymentDueDate} onChange={handleChange}>
                    {[5, 10, 15, 20, 25, 30].map(day => <option key={day} value={day}>Dia {day}</option>)}
                </WizardSelect>
            </div>
        </div>
    );
};

const SuccessStep = ({ formData, onAddAnother, onClose, isEditing }: any) => (
    <div className="p-8 text-center flex flex-col items-center">
        <TickCircleIcon size={56} variant="Bold" className="text-green-500 mb-4" />
        <h3 className="text-2xl font-bold text-slate-800">
            {isEditing ? 'Aluno atualizado com sucesso!' : 'Aluno adicionado com sucesso!'}
        </h3>
        <p className="mt-2 text-slate-600">
            {isEditing 
                ? `O perfil de ${formData.name} foi atualizado.`
                : `O perfil de ${formData.name} foi criado e já está ativo na plataforma.`
            }
        </p>
        
        <div className="w-full text-left bg-slate-50 border border-slate-200 rounded-lg p-4 mt-6 space-y-2 text-sm max-w-sm">
            <h4 className="font-bold text-slate-700 mb-2">Resumo</h4>
            <div className="flex justify-between"><span className="text-slate-500">Nome:</span><span className="font-medium text-slate-800">{formData.name}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">CPF:</span><span className="font-medium text-slate-800">{formData.cpf}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Turma:</span><span className="font-medium text-slate-800">{MOCK_CLASSES_DETAILED.find(c => c.id === formData.classId)?.name || 'N/A'}</span></div>
        </div>
        
        <div className="flex items-center gap-3 mt-8">
            {!isEditing && <Button variant="secondary" onClick={onAddAnother}>Adicionar Outro Aluno</Button>}
            <Button onClick={onClose}>{isEditing ? 'Fechar' : 'Ver Perfil do Aluno'}</Button>
        </div>
        <button onClick={onClose} className="text-sm font-semibold text-slate-600 hover:underline mt-4">
            Voltar para a Lista de Alunos
        </button>
    </div>
);


export default StudentFormModal;