
import React from 'react';
import Card from '../ui/Card';
import { MOCK_SUBJECT_AVERAGES } from '../../lib/mockData';

const AverageGrades: React.FC = () => {
  return (
    <Card.Container>
      <Card.Header>
        <Card.Title>Média de Notas por Matéria</Card.Title>
      </Card.Header>
      <Card.Content>
        <div className="space-y-5">
          {MOCK_SUBJECT_AVERAGES.map((subject) => (
            <div key={subject.name}>
              <div className="flex justify-between items-center mb-1">
                <p className="text-sm font-medium text-slate-700">{subject.name}</p>
                <p className="text-sm font-semibold text-slate-800">{subject.average.toFixed(1)}</p>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                  className={`${subject.color} h-2 rounded-full`}
                  style={{ width: `${subject.average * 10}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </Card.Content>
    </Card.Container>
  );
};

export default AverageGrades;