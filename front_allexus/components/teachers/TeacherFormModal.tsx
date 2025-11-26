import React, { useState, useEffect } from 'react';
import { Teacher, Subject } from '../../types';
import { MOCK_SUBJECTS } from '../../lib/mockData';
import { CloseIcon, ArrowRightIcon, ArrowLeftIcon, TickCircleIcon, UserAddIcon, EyeIcon, EyeSlashIcon, EditIcon } from '../icons';
import Button from '../ui/Button';
import SelectSubjectsModal from './SelectSubjectsModal';

interface TeacherFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (teacher: Omit<Teacher, 'id' | 'avatarUrl'>) => void;
  teacherToEdit: Teacher | null;
}

const initialFormData: Omit<Teacher, 'id' | 'avatarUrl'> = {
  name: '', cpf: '', birthDate: '', gender: 'Masculino', email: '', phone: '',
  educationLevel: 'Mestrado', fieldOfStudy: '', subjects: [],
  username: '', password: '',
};

const WizardInput = (props: React.InputHTMLAttributes<HTMLInputElement> & { label: string, id: string, valid?: boolean }) => (
  <div>
    <label htmlFor={props.id} className="block text-sm font-medium text-primary-700 mb-1.5">{props.label}</label>
    <div className="relative">
      <input {...props} className={`w-full px-3.5 py-2.5 bg-white border ${props.valid ? 'border-green-500' : 'border-slate-300'} rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-300 transition`} />
      {props.valid && <TickCircleIcon size={20} variant="Bold" className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500" />}
    </div>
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


const TeacherFormModal: React.FC<TeacherFormModalProps> = ({ 
    isOpen, onClose, onSave, teacherToEdit
}) => {
  const [step, setStep] = useState<number | 'success'>(1);
  const [formData, setFormData] = useState(initialFormData);
  const [isSubjectsModalOpen, setSubjectsModalOpen] = useState(false);
  
  const resetForm = () => {
      setStep(1);
      setFormData(initialFormData);
  }

  useEffect(() => {
    if (isOpen) {
      if (teacherToEdit) {
        // When editing, pre-fill form data but clear password for security
        setFormData({ ...teacherToEdit, password: '' });
        setStep(1);
      } else {
        resetForm();
      }
    }
  }, [isOpen, teacherToEdit]);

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
  }
  
  if (!isOpen) return null;

  const steps = [
      { num: 1, title: "Dados Pessoais" },
      { num: 2, title: "Contato e Qualificação Profissional" },
      { num: 3, title: "Credenciais de Acesso" },
  ];

  const currentStepDetails = typeof step === 'number' ? steps[step - 1] : null;
  // FIX: The `step` variable can be a string ('success'), which is not a valid array index. Added a type check to ensure `step` is a number before attempting to access the array.
  const CurrentStepComponent = typeof step === 'number' && currentStepDetails ? [Step1, Step2, Step3][step - 1] : null;

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={handleClose}>
        <div
          className="bg-white rounded-2xl shadow-xl w-full max-w-lg mx-4 transform transition-all"
          onClick={e => e.stopPropagation()}
        >
          {step !== 'success' && CurrentStepComponent && currentStepDetails ? (
            <form onSubmit={handleSubmit}>
              <div className="p-6">
                <div className="flex justify-between items-start mb-1">
                    <h3 className="text-xl font-bold text-slate-800">{teacherToEdit ? 'Editar Professor' : 'Adicionar Professor'}</h3>
                    <button type="button" onClick={handleClose} className="text-slate-400 hover:text-slate-700">
                        <CloseIcon size={24} variant="Bold" />
                    </button>
                </div>
                <p className="text-sm text-slate-500">Etapa {currentStepDetails.num} de {steps.length}: {currentStepDetails.title}</p>
              </div>

              <div className="p-6 border-y border-slate-200">
                  <CurrentStepComponent formData={formData} setFormData={setFormData} onOpenSubjects={() => setSubjectsModalOpen(true)} />
              </div>
              
              <div className="flex justify-between items-center p-4 bg-slate-50 rounded-b-2xl">
                <Button type="button" variant="ghost" onClick={handleBack} disabled={step === 1}>
                    <ArrowLeftIcon size={16} />
                    Voltar
                </Button>
                {step < steps.length ? (
                    <Button type="button" onClick={handleNext}>
                        Próximo
                        <ArrowRightIcon size={16} />
                    </Button>
                ) : (
                    <Button type="submit">
                        {teacherToEdit ? <EditIcon size={18} /> : <UserAddIcon size={18} />}
                        {teacherToEdit ? 'Salvar Alterações' : 'Adicionar Professor'}
                    </Button>
                )}
              </div>
            </form>
          ) : (
             <SuccessStep formData={formData} onAddAnother={resetForm} onClose={handleClose} isEditing={!!teacherToEdit} />
          )}
        </div>
      </div>
      <SelectSubjectsModal
          isOpen={isSubjectsModalOpen}
          onClose={() => setSubjectsModalOpen(false)}
          allSubjects={MOCK_SUBJECTS}
          selectedSubjects={formData.subjects}
          onSave={(subjects) => {
              setFormData(prev => ({...prev, subjects}));
              setSubjectsModalOpen(false);
          }}
      />
    </>
  );
};

const Step1 = ({ formData, setFormData }: any) => {
    const handleGenderChange = (gender: string) => {
        setFormData((prev: Teacher) => ({...prev, gender}));
    };
    const genders = ['Feminino', 'Masculino', 'Outro', 'Prefiro não informar'];

    return (
        <div className="space-y-4">
            <WizardInput label="Nome Completo" id="name" name="name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} valid={formData.name.length > 3} required/>
            <div className="grid grid-cols-2 gap-4">
                <WizardInput label="Data de Nascimento" id="birthDate" name="birthDate" type="date" value={formData.birthDate} onChange={e => setFormData({...formData, birthDate: e.target.value})} required />
                <WizardInput label="CPF" id="cpf" name="cpf" value={formData.cpf} onChange={e => setFormData({...formData, cpf: e.target.value})} required/>
            </div>
            <div>
                <label className="block text-sm font-medium text-primary-700 mb-1.5">Gênero</label>
                <div className="flex flex-wrap gap-2">
                    {genders.map(gender => (
                        <button type="button" key={gender} onClick={() => handleGenderChange(gender)} className={`px-4 py-2 text-sm font-medium rounded-lg border transition-colors ${formData.gender === gender ? 'bg-primary-500 text-white border-primary-500' : 'bg-white border-slate-300 hover:bg-slate-50'}`}>
                            {gender}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

const Step2 = ({ formData, setFormData, onOpenSubjects }: any) => {
    const removeSubject = (subjectToRemove: Pick<Subject, 'id' | 'name'>) => {
        setFormData((prev: typeof formData) => ({
            ...prev,
            subjects: prev.subjects.filter((s) => s.id !== subjectToRemove.id),
        }));
    };
    
    return (
        <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                 <WizardInput label="Email" id="email" name="email" type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} valid={formData.email.includes('@')} required />
                 <WizardInput label="Telefone" id="phone" name="phone" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <WizardSelect label="Grau de Instrução" id="educationLevel" name="educationLevel" value={formData.educationLevel} onChange={e => setFormData({...formData, educationLevel: e.target.value})}>
                    <option>Graduação</option>
                    <option>Pós-graduação</option>
                    <option>Mestrado</option>
                    <option>Doutorado</option>
                </WizardSelect>
                <WizardInput label="Área de Formação" id="fieldOfStudy" name="fieldOfStudy" value={formData.fieldOfStudy} onChange={e => setFormData({...formData, fieldOfStudy: e.target.value})} />
            </div>
            <div>
                 <label className="block text-sm font-medium text-primary-700 mb-1.5">Matéria(s) que Leciona</label>
                 <div className="p-2 border border-slate-300 rounded-lg min-h-[80px]">
                     {formData.subjects.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                            {formData.subjects.map((s: Pick<Subject, 'id' | 'name'>) => (
                                <span key={s.id} className="flex items-center gap-1.5 bg-primary-100 text-primary-800 text-sm font-medium px-2.5 py-1 rounded-full">
                                    {s.name}
                                    <button type="button" onClick={() => removeSubject(s)}>
                                        <CloseIcon size={14} />
                                    </button>
                                </span>
                            ))}
                        </div>
                     ) : (
                         <p className="text-sm text-slate-400 p-2">Adicionar matéria...</p>
                     )}
                 </div>
                 <button type="button" onClick={onOpenSubjects} className="text-sm font-semibold text-primary-600 hover:underline mt-2">Adicionar matéria...</button>
            </div>
        </div>
    );
};

const Step3 = ({ formData, setFormData }: any) => {
    const [confirmPassword, setConfirmPassword] = useState('');
    const [passwordVisible, setPasswordVisible] = useState(false);
    
    const getPasswordStrength = (password: string) => {
        let score = 0;
        if (!password) return 0;
        if (password.length > 8) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;
        return score;
    };
    
    const strength = getPasswordStrength(formData.password || '');
    const strengthText = ['Fraca', 'Razoável', 'Boa', 'Forte'][strength -1] || '';
    const strengthColors = ['bg-red-500', 'bg-yellow-500', 'bg-green-500', 'bg-green-600'];

    return (
        <div className="space-y-4">
            <WizardInput label="Usuário" id="username" name="username" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} valid={formData.username.length > 4} required />
            <div>
                <label className="block text-sm font-medium text-primary-700 mb-1.5">Senha</label>
                <div className="relative">
                    <input type={passwordVisible ? 'text' : 'password'} id="password" name="password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} placeholder="Deixe em branco para não alterar" className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-300 transition" />
                    <button type="button" onClick={() => setPasswordVisible(!passwordVisible)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                        {passwordVisible ? <EyeSlashIcon size={20} /> : <EyeIcon size={20} />}
                    </button>
                </div>
                {formData.password && (
                    <div className="mt-2">
                        <div className="flex justify-between items-center text-xs mb-1">
                            <span className="font-semibold text-slate-600">Força da senha: {strengthText}</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-1.5">
                            <div className={`h-1.5 rounded-full transition-all ${strengthColors[strength-1] || ''}`} style={{ width: `${strength * 25}%`}}></div>
                        </div>
                    </div>
                )}
            </div>
            <div>
                <WizardInput label="Confirmar Senha" id="confirmPassword" name="confirmPassword" type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} valid={formData.password && formData.password === confirmPassword} />
                {formData.password && confirmPassword && formData.password !== confirmPassword && <p className="text-xs text-red-600 mt-1">As senhas não coincidem.</p>}
            </div>
        </div>
    );
};

const SuccessStep = ({ formData, onAddAnother, onClose, isEditing }: any) => (
    <div className="p-8 text-center flex flex-col items-center">
        <TickCircleIcon size={56} variant="Bold" className="text-green-500 mb-4" />
        <h3 className="text-2xl font-bold text-slate-800">
            {isEditing ? 'Professor atualizado com sucesso!' : 'Professor adicionado com sucesso!'}
        </h3>
        <p className="mt-2 text-slate-600">
            {isEditing 
                ? `O perfil de ${formData.name} foi atualizado.`
                : `O perfil de ${formData.name} foi criado e já está ativo na plataforma.`
            }
        </p>
        
        <div className="w-full text-left bg-slate-50 border border-slate-200 rounded-lg p-4 mt-6 space-y-2 text-sm">
            <h4 className="font-bold text-slate-700 mb-2">Resumo do Cadastro</h4>
            <div className="flex justify-between"><span className="text-slate-500">Nome:</span><span className="font-medium text-slate-800">{formData.name}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">CPF:</span><span className="font-medium text-slate-800">{formData.cpf}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">E-mail:</span><span className="font-medium text-slate-800">{formData.email}</span></div>
        </div>
        
        <div className="flex items-center gap-3 mt-8">
            {!isEditing && <Button variant="secondary" onClick={onAddAnother}>Adicionar Outro</Button>}
            <Button onClick={onClose}>{isEditing ? 'Fechar' : 'Ver Perfil do Professor'}</Button>
        </div>
        <button onClick={onClose} className="text-sm font-semibold text-slate-600 hover:underline mt-4">
            Voltar para a Lista de Professores
        </button>
    </div>
);


export default TeacherFormModal;