import React from 'react';

interface CardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  className?: string;
}

// FIX: Added a common props interface for Card sub-components to accept a className.
interface CardSubComponentProps {
    children: React.ReactNode;
    className?: string;
}

const Card: React.FC<CardProps> & {
    Container: React.FC<CardSubComponentProps>;
    Header: React.FC<CardSubComponentProps>;
    Title: React.FC<CardSubComponentProps>;
    Content: React.FC<CardSubComponentProps>;
} = ({ title, value, icon, className }) => {
  return (
    <div className={`bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4 ${className || ''}`}>
      <div className="flex-shrink-0 bg-slate-100 rounded-full p-3">
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="text-2xl font-semibold text-slate-800">{value}</p>
      </div>
    </div>
  );
};

// FIX: Added className prop to Card.Container to allow for custom styling.
const CardContainer: React.FC<CardSubComponentProps> = ({children, className}) => (
    <div className={`bg-white rounded-xl border border-slate-200 shadow-sm ${className || ''}`}>
        {children}
    </div>
);

// FIX: Added className prop to Card.Header to allow for custom styling.
const CardHeader: React.FC<CardSubComponentProps> = ({children, className}) => (
    <div className={`p-4 sm:p-6 border-b border-slate-200 ${className || ''}`}>
        {children}
    </div>
);

// FIX: Added className prop to Card.Title to allow for custom styling.
const CardTitle: React.FC<CardSubComponentProps> = ({children, className}) => (
    <h3 className={`text-lg font-semibold text-slate-800 ${className || ''}`}>{children}</h3>
);

// FIX: Added className prop to Card.Content to allow for custom styling.
const CardContent: React.FC<CardSubComponentProps> = ({children, className}) => (
    <div className={`p-4 sm:p-6 ${className || ''}`}>
        {children}
    </div>
);

Card.Container = CardContainer;
Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Content = CardContent;

export default Card;