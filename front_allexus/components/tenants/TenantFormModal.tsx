
import React, { useState, useEffect } from 'react';
import { Tenant } from '../../types';
import Button from '../ui/Button';
import { CloseIcon, ArrowRightIcon, ArrowLeftIcon, TickCircleIcon, EyeIcon, EyeSlashIcon, EditIcon, UserAddIcon } from '../icons';

type FormData = Omit<Tenant, 'id' | 'createdAt' | 'plan' | 'lastAccess'>;

type StepProps = {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  tenantToEdit: Tenant | null;
  oldPassword: string;
  setOldPassword: React.Dispatch<React.SetStateAction<string>>;
  confirmPassword: string;
  setConfirmPassword: React.Dispatch<React.SetStateAction<string>>;
  error: string;
};

interface TenantFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (tenant: FormData) => void;
  tenantToEdit: Tenant | null;
}

const initialFormData: FormData = {
  name: '', cnpj: '', address: '', phone: '',
  levels: [], shifts: [], initialFee: 0,
  email: '', username: '', password: '',
  status: 'active',
};

const EDUCATION_LEVELS = [
  'Educação Infantil (Créche e Pré-escola)',
  'Fundamental I (1° ao 5° Ano)',
  'Fundamental II (6° ao 9° ano)',
  'Ensino Médio (1° ao 3° Ano)',
  'EJ (Educação de Jovens e Adultos)',
  'Cursos Livres',
  'Ensino Técnico (Cursos Técnicos)',
];
const SHIFTS = ['Manhã', 'Tarde', 'Noite'];

const TenantFormModal: React.FC<TenantFormModalProps> = ({ isOpen, onClose, onSave, tenantToEdit }) => {
  const [step, setStep] = useState<number | 'success'>(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [oldPassword, setOldPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [stepError, setStepError] = useState('');

  const isEditing = !!tenantToEdit;
  
  const resetForm = () => {
      setStep(1);
      setFormData(initialFormData);
      setOldPassword('');
      setConfirmPassword('');
      setStepError('');
  }

  useEffect(() => {
    if (isOpen) {
      if (tenantToEdit) {
        setFormData({ ...tenantToEdit, password: '' }); // Clear password for editing
        setStep(1);
      } else {
        resetForm();
      }
    } else {
        resetForm();
    }
  }, [isOpen, tenantToEdit]);

  const validateStep3 = (): boolean => {
      setStepError('');
      const newPassword = formData.password || '';

      if (isEditing && newPassword) {
          if (!oldPassword) {
              setStepError('A senha antiga é obrigatória para definir uma nova.');
              return false;
          }
          if (oldPassword !== tenantToEdit.password) {
              setStepError('A senha antiga está incorreta.');
              return false;
          }
      }

      if (newPassword !== confirmPassword) {
          setStepError('As novas senhas não coincidem.');
          return false;
      }

      if (!isEditing && !newPassword) {
          setStepError('A senha é obrigatória.');
          return false;
      }
      
      return true;
  }

  const handleNext = () => {
    setStepError('');
    setStep(prev => {
      if (typeof prev === 'number') {
        return prev + 1;
      }
      return prev;
    });
  };
  const handleBack = () => {
    setStepError('');
    setStep(prev => {
      if (typeof prev === 'number') {
        return prev - 1;
      }
      return prev;
    });
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep3()) {
        onSave(formData);
        setStep('success');
    }
  };
  
  const handleClose = () => {
      resetForm();
      onClose();
  }
  
  if (!isOpen) return null;

  const steps = [
      { num: 1, title: "Informações Básicas" },
      { num: 2, title: "Informações de Configuração" },
      { num: 3, title: "Informações de Login" },
  ];
  const stepComponents: React.FC<StepProps>[] = [Step1, Step2, Step3];

  const currentStepDetails = typeof step === 'number' ? steps[step - 1] : null;
  const CurrentStepComponent = typeof step === 'number' && currentStepDetails ? stepComponents[step - 1] : null;

  return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={handleClose}>
        <div
          className="bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 transform transition-all max-h-[90vh] flex flex-col"
          onClick={e => e.stopPropagation()}
        >
          {step !== 'success' && CurrentStepComponent && currentStepDetails ? (
            <form onSubmit={handleSubmit} className="flex flex-col h-full">
              <header className="p-6">
                <div className="flex justify-between items-start mb-1">
                    <h3 className="text-xl font-bold text-slate-800">{tenantToEdit ? 'Editar Escola' : 'Adicionar Nova Escola'}</h3>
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
                    tenantToEdit={tenantToEdit}
                    oldPassword={oldPassword}
                    setOldPassword={setOldPassword}
                    confirmPassword={confirmPassword}
                    setConfirmPassword={setConfirmPassword}
                    error={stepError}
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
                        {tenantToEdit ? <EditIcon size={18} /> : <UserAddIcon size={18} />}
                        {tenantToEdit ? 'Salvar Alterações' : 'Adicionar Escola'}
                    </Button>
                )}
              </footer>
            </form>
          ) : (
             <SuccessStep formData={formData} onAddAnother={resetForm} onClose={handleClose} isEditing={isEditing} />
          )}
        </div>
      </div>
  );
};

const WizardInput: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label: string, id: string }> = ({ label, id, ...props }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1.5">{label}</label>
        <input id={id} {...props} className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-300 transition disabled:bg-slate-100" />
    </div>
);

const TagGroup: React.FC<{ label: string; options: string[]; selected: string[]; onChange: (option: string) => void; }> = ({ label, options, selected, onChange }) => (
    <div>
        <label className="block text-sm font-medium text-slate-700 mb-3">{label}</label>
        <div className="flex flex-wrap gap-3">
            {options.map(option => {
                const isSelected = selected.includes(option);
                return (
                    <button
                        type="button"
                        key={option}
                        onClick={() => onChange(option)}
                        className={`px-4 py-2 text-sm font-medium rounded-lg border transition-all duration-200 ${
                            isSelected
                                ? 'bg-primary-600 text-white border-primary-600 shadow-sm'
                                : 'bg-white border-slate-300 hover:bg-slate-50 hover:border-slate-400'
                        }`}
                    >
                        {option}
                    </button>
                );
            })}
        </div>
    </div>
);

// Step 1: Basic Information
const Step1: React.FC<StepProps> = ({ formData, setFormData }) => {
    const [cnpjLoading, setCnpjLoading] = useState(false);
    const [cnpjError, setCnpjError] = useState<string | null>(null);

    const maskCNPJ = (value: string) => {
        return value
            .replace(/\D/g, '')
            .replace(/(\d{2})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d)/, '$1/$2')
            .replace(/(\d{4})(\d)/, '$1-$2')
            .replace(/(-\d{2})\d+?$/, '$1');
    };

    const maskPhone = (value: string) => {
        return value
            .replace(/\D/g, '')
            .replace(/(\d{2})(\d)/, '($1) $2')
            .replace(/(\d{5})(\d)/, '$1-$2')
            .replace(/(-\d{4})\d+?$/, '$1');
    };

    const handleCnpjBlur = async (e: React.FocusEvent<HTMLInputElement>) => {
        const cnpj = e.target.value.replace(/\D/g, '');
        if (cnpj.length !== 14) {
            setCnpjError(null);
            return;
        }

        setCnpjLoading(true);
        setCnpjError(null);
        try {
            const response = await fetch(`https://brasilapi.com.br/api/cnpj/v1/${cnpj}`);
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'CNPJ não encontrado ou inválido.');
            }
            const data = await response.json();
            
            const addressParts = [
                data.logradouro,
                data.numero,
                data.bairro,
                data.municipio ? `${data.municipio} - ${data.uf}` : null
            ];
            const fullAddress = addressParts.filter(Boolean).join(', ');

            setFormData(prev => ({
                ...prev,
                name: data.razao_social || prev.name,
                address: fullAddress || prev.address,
            }));
        } catch (error) {
            setCnpjError(error instanceof Error ? error.message : 'Erro ao buscar CNPJ.');
        } finally {
            setCnpjLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="space-y-5">
            <div>
                <label htmlFor="cnpj" className="block text-sm font-medium text-slate-700 mb-1.5">CNPJ</label>
                <div className="relative">
                    <input
                        id="cnpj"
                        name="cnpj"
                        value={formData.cnpj}
                        onChange={e => setFormData(prev => ({ ...prev, cnpj: maskCNPJ(e.target.value) }))}
                        onBlur={handleCnpjBlur}
                        placeholder="00.000.000/0000-00"
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-300 transition"
                        disabled={cnpjLoading}
                    />
                    {cnpjLoading && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2">
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-600"></div>
                        </div>
                    )}
                </div>
                {cnpjError && <p className="text-xs text-red-600 mt-1">{cnpjError}</p>}
            </div>

            <WizardInput label="Nome da Escola" id="name" name="name" value={formData.name} onChange={handleChange} disabled={cnpjLoading} />
            <WizardInput label="Endereço" id="address" name="address" value={formData.address} onChange={handleChange} disabled={cnpjLoading} />
            <WizardInput
                label="Telefone"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={e => setFormData(prev => ({ ...prev, phone: maskPhone(e.target.value) }))}
                placeholder="(00)00000-0000"
            />
        </div>
    );
};

// Step 2: Configuration
const Step2: React.FC<StepProps> = ({ formData, setFormData }) => {
    const handleCheckboxChange = (field: 'levels' | 'shifts', value: string) => {
        setFormData(prev => {
            const currentValues = prev[field];
            const newValues = currentValues.includes(value)
                ? currentValues.filter(v => v !== value)
                : [...currentValues, value];
            return { ...prev, [field]: newValues };
        });
    };

    const handleFeeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const rawValue = e.target.value.replace(/\D/g, '');
        const numberValue = Number(rawValue) / 100;
        setFormData(p => ({ ...p, initialFee: numberValue }));
    };

    const formatFee = (value: number) => {
        if (!value && value !== 0) return '';
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        }).format(value);
    };

    return (
        <div className="space-y-8">
            <TagGroup 
                label="Níveis de Ensino" 
                options={EDUCATION_LEVELS} 
                selected={formData.levels} 
                onChange={(v) => handleCheckboxChange('levels', v)} 
            />
            <TagGroup 
                label="Turnos" 
                options={SHIFTS} 
                selected={formData.shifts} 
                onChange={(v) => handleCheckboxChange('shifts', v)} 
            />
            <WizardInput 
                label="Valor Inicial da Mensalidade" 
                id="initialFee" 
                name="initialFee" 
                type="text"
                placeholder="R$ 0,00"
                value={formatFee(formData.initialFee)} 
                onChange={handleFeeChange}
            />
        </div>
    );
};

// Step 3: Login Information
const Step3: React.FC<StepProps> = ({ formData, setFormData, tenantToEdit, oldPassword, setOldPassword, confirmPassword, setConfirmPassword, error }) => {
    const [passwordVisible, setPasswordVisible] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    
    const getPasswordStrength = (password: string) => {
        let score = 0;
        if (!password) return 0;
        if (password.length >= 8) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;
        return score;
    };

    const newPassword = formData.password || '';
    const strength = getPasswordStrength(newPassword);
    const strengthText = ['Muito Fraca', 'Fraca', 'Razoável', 'Forte'][strength - 1] || '';
    const strengthColors = ['bg-red-500', 'bg-yellow-500', 'bg-green-500', 'bg-green-600'];

    return (
        <div className="space-y-5">
            <WizardInput label="Email de Acesso" id="email" name="email" type="email" value={formData.email} onChange={handleChange} required />
            <WizardInput label="Nome de Usuário" id="username" name="username" value={formData.username} onChange={handleChange} required />
            
            {tenantToEdit && (
                 <WizardInput
                    label="Senha antiga"
                    id="oldPassword"
                    name="oldPassword"
                    type="password"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    placeholder="Necessária para alterar a senha"
                    required={!!newPassword}
                />
            )}
            
            <div>
                <label htmlFor="password-tenant" className="block text-sm font-medium text-slate-700 mb-1.5">
                  {tenantToEdit ? "Crie uma nova senha forte" : "Crie uma senha forte"}
                </label>
                <div className="relative">
                    <input 
                        id="password-tenant" 
                        name="password" 
                        type={passwordVisible ? 'text' : 'password'} 
                        value={newPassword} 
                        onChange={handleChange} 
                        placeholder={tenantToEdit ? "Deixe em branco para não alterar" : ""}
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-300 transition" 
                        required={!tenantToEdit}
                    />
                    <button type="button" onClick={() => setPasswordVisible(!passwordVisible)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                        {passwordVisible ? <EyeSlashIcon size={20} /> : <EyeIcon size={20} />}
                    </button>
                </div>
                 {newPassword && (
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
                <WizardInput 
                    label={tenantToEdit ? "Confirmar a nova Senha" : "Confirmar Senha"}
                    id="confirmPassword" 
                    name="confirmPassword" 
                    type="password" 
                    value={confirmPassword} 
                    onChange={e => setConfirmPassword(e.target.value)}
                    required={!!newPassword || !tenantToEdit}
                />
            </div>
            {error && <div className="p-3 bg-red-100 text-red-700 rounded-md text-sm font-medium">{error}</div>}
        </div>
    );
};

// Success Step
const SuccessStep: React.FC<{ formData: FormData; onAddAnother: () => void; onClose: () => void; isEditing: boolean }> = ({ formData, onAddAnother, onClose, isEditing }) => (
    <div className="p-8 text-center flex flex-col items-center">
        <TickCircleIcon size={56} variant="Bold" className="text-green-500 mb-4" />
        <h3 className="text-2xl font-bold text-slate-800">
            {isEditing ? 'Escola atualizada com sucesso!' : 'Escola adicionada com sucesso!'}
        </h3>
        <p className="mt-2 text-slate-600">
            O perfil de {formData.name} foi {isEditing ? 'atualizado' : 'criado'} e já está ativo na plataforma.
        </p>
        <div className="w-full text-left bg-slate-50 border border-slate-200 rounded-lg p-4 mt-6 space-y-2 text-sm max-w-sm">
            <h4 className="font-bold text-slate-700 mb-2">Resumo</h4>
            <div className="flex justify-between"><span className="text-slate-500">Nome:</span><span className="font-medium text-slate-800">{formData.name}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">CNPJ:</span><span className="font-medium text-slate-800">{formData.cnpj}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">E-mail:</span><span className="font-medium text-slate-800">{formData.email}</span></div>
        </div>
        <div className="flex items-center gap-3 mt-8">
            <Button onClick={onClose}>Fechar</Button>
        </div>
    </div>
);

export default TenantFormModal;