
import React from 'react';
import { IconProps } from '../icons';

interface StatCardProps {
  value: string;
  title: string;
  icon: React.FC<IconProps>;
  color: 'stat-green' | 'stat-yellow' | 'stat-red' | 'stat-blue';
}

const StatCard: React.FC<StatCardProps> = ({ value, title, icon: Icon, color }) => {
  const colorClasses = {
    'stat-green': 'bg-stat-green',
    'stat-yellow': 'bg-stat-yellow',
    'stat-red': 'bg-stat-red',
    'stat-blue': 'bg-stat-blue',
  };

  return (
    <div className={`${colorClasses[color]} text-white p-5 rounded-xl shadow-lg flex items-center justify-between`}>
      <div>
        <p className="text-3xl font-bold">{value}</p>
        <p className="text-sm">{title}</p>
      </div>
      <div className="bg-white bg-opacity-20 rounded-full p-3">
        <Icon size={24} />
      </div>
    </div>
  );
};

export default StatCard;