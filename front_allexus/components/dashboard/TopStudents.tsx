
import React from 'react';
import Card from '../ui/Card';
import { MOCK_TOP_STUDENTS } from '../../lib/mockData';

const TopStudents: React.FC = () => {
  return (
    <Card.Container>
      <Card.Header>
        <Card.Title>Melhores Alunos</Card.Title>
        <p className="text-sm text-slate-500 mt-1">Por média geral</p>
      </Card.Header>
      <Card.Content>
        <ul className="space-y-4">
          {MOCK_TOP_STUDENTS.map(student => (
            <li key={student.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img src={student.avatarUrl} alt={student.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-sm text-slate-800">{student.name}</p>
                  <p className="text-xs text-slate-500">{student.class}</p>
                </div>
              </div>
              <div className="bg-primary-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                {student.grade.toFixed(1)}
              </div>
            </li>
          ))}
        </ul>
      </Card.Content>
    </Card.Container>
  );
};

export default TopStudents;