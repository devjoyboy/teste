import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import Card from '../ui/Card';
import { MOCK_USER_ROLE_DISTRIBUTION } from '../../lib/mockData';

const UserDistributionChart: React.FC = () => {
    const data = MOCK_USER_ROLE_DISTRIBUTION;

  return (
    <Card.Container>
      <Card.Header>
        <Card.Title>Distribuição de Usuários</Card.Title>
      </Card.Header>
      <Card.Content>
        <div className="w-full h-48 flex items-center justify-between">
          <div className="w-1/2 h-full">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={60}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="w-1/2 pl-4">
            <ul className="space-y-2 text-sm">
                {data.map((entry, index) => (
                <li key={`item-${index}`} className="flex items-center">
                    <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: entry.color }}></span>
                    <span className="text-slate-600">{entry.name} ({entry.value})</span>
                </li>
                ))}
            </ul>
          </div>
        </div>
      </Card.Content>
    </Card.Container>
  );
};

export default UserDistributionChart;
