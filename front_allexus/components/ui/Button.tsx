
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  // FIX: Add size prop to allow for different button sizes.
  size?: 'default' | 'sm';
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', size = 'default', className = '', ...props }) => {
  const baseClasses = "font-semibold rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 inline-flex items-center justify-center gap-2";
  
  // FIX: Define classes for different sizes.
  const sizeClasses = {
    default: "px-5 py-2.5 text-sm",
    sm: "px-3 py-1.5 text-xs",
  };

  const variantClasses = {
    primary: "text-white bg-primary-600 hover:bg-primary-700 focus:ring-primary-500 disabled:bg-primary-400",
    secondary: "text-slate-700 bg-slate-100 hover:bg-slate-200 focus:ring-slate-500 border border-slate-300",
    ghost: "text-slate-700 bg-transparent hover:bg-slate-100 focus:ring-slate-500",
  };

  return (
    <button className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;