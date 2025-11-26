
import React from 'react';
import Card from '../ui/Card';

const TeacherPerformance: React.FC = () => {
  return (
    <Card.Container>
      <Card.Header>
        <Card.Title>Performance dos Professores</Card.Title>
      </Card.Header>
      <Card.Content>
        <div className="h-40 flex items-center justify-center bg-slate-50 rounded-lg">
          <p className="text-sm text-slate-400">Gráfico de performance</p>
        </div>
      </Card.Content>
    </Card.Container>
  );
};

export default TeacherPerformance;