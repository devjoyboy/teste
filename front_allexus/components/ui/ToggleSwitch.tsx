import React from 'react';

interface ToggleSwitchProps {
  label: string;
  enabled: boolean;
  onChange: (enabled: boolean) => void;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ label, enabled, onChange }) => {
  return (
    <label htmlFor={label} className="flex items-center justify-between cursor-pointer p-1">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <div className="relative">
        <input id={label} type="checkbox" className="sr-only" checked={enabled} onChange={() => onChange(!enabled)} />
        <div className={`block w-14 h-8 rounded-full transition ${enabled ? 'bg-primary-600' : 'bg-slate-300'}`}></div>
        <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full shadow-md transition-transform ${enabled ? 'translate-x-6' : ''}`}></div>
      </div>
    </label>
  );
};

export default ToggleSwitch;