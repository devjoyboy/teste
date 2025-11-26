import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';
import Card from '../ui/Card';
import { MOCK_STUDENT_PROPORTIONS_DATA, MOCK_STUDENT_PROPORTIONS_COLORS } from '../../lib/mockData';

const StudentProportionsChart: React.FC = () => {
    const data = MOCK_STUDENT_PROPORTIONS_DATA;
    const colors = MOCK_STUDENT_PROPORTIONS_COLORS;

    const renderLegend = (props: any) => {
        const { payload } = props;
        return (
            <div className="flex items-center justify-center gap-6 mt-4">
                {payload.map((entry: any, index: number) => (
                    <div key={`item-${index}`} className="flex items-center text-sm">
                        <span className="w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: entry.color }}></span>
                        <span className="text-slate-600">{entry.payload.name}</span>
                        <span className="font-semibold text-slate-800 ml-1">({entry.payload.students} alunos)</span>
                    </div>
                ))}
            </div>
        );
    };

    return (
        <Card.Container>
            <Card.Header>
                <Card.Title>Proporção de Alunos</Card.Title>
            </Card.Header>
            <Card.Content>
                <div className="w-full h-40">
                    <ResponsiveContainer>
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                innerRadius={50}
                                outerRadius={70}
                                fill="#8884d8"
                                paddingAngle={5}
                                dataKey="value"
                                stroke="none"
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                                ))}
                            </Pie>
                            <Legend content={renderLegend} verticalAlign="bottom" wrapperStyle={{top: 165}} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </Card.Content>
        </Card.Container>
    );
};

export default StudentProportionsChart;
