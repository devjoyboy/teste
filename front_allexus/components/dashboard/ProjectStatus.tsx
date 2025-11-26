
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';
import Card from '../ui/Card';
import { MOCK_PROJECT_STATUS } from '../../lib/mockData';

const ProjectStatus: React.FC = () => {
  const { total, data } = MOCK_PROJECT_STATUS;

  const renderLegend = (props: any) => {
    const { payload } = props;
    return (
      <ul className="flex flex-col space-y-2 mt-4 text-sm">
        {payload.map((entry: any, index: number) => (
          <li key={`item-${index}`} className="flex items-center">
            <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: entry.color }}></span>
            <span className="text-slate-600">{entry.payload.name} ({entry.payload.value})</span>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <Card.Container>
      <Card.Header>
        <Card.Title>Status de Projetos</Card.Title>
      </Card.Header>
      <Card.Content>
        <div className="flex flex-col sm:flex-row items-center justify-between">
          <div className="w-full sm:w-1/2 h-40 relative">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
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
            <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-3xl font-bold text-slate-800">
                    {Math.round((data[0].value / total) * 100)}%
                </span>
                <span className="text-sm text-slate-500">Concluído</span>
            </div>
          </div>
          <div className="w-full sm:w-1/2 mt-4 sm:mt-0 sm:pl-6">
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

export default ProjectStatus;