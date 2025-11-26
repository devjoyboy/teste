import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';
import Card from '../ui/Card';
import { MOCK_PLAN_DISTRIBUTION } from '../../lib/mockData';

const PlanDistributionChart: React.FC = () => {
  const data = MOCK_PLAN_DISTRIBUTION;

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
        <Card.Title>Distribuição de Planos</Card.Title>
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

export default PlanDistributionChart;
