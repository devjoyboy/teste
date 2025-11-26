import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Card from '../ui/Card';
import { MOCK_FINANCIAL_OVERVIEW } from '../../lib/mockData';

const FinancialOverviewChart: React.FC = () => {
  return (
    <Card.Container>
        <Card.Header>
            <Card.Title>Visão Geral Financeira</Card.Title>
            <p className="text-sm text-slate-500 mt-1">Receitas e Despesas (últimos 7 meses)</p>
        </Card.Header>
        <Card.Content>
            <div className="w-full h-72">
                <ResponsiveContainer>
                    <BarChart
                        data={MOCK_FINANCIAL_OVERVIEW}
                        margin={{
                            top: 5, right: 20, left: -10, bottom: 5,
                        }}
                        barGap={8}
                    >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} tickFormatter={(value: number) => `R$${value/1000}k`} />
                        <Tooltip
                            cursor={{ fill: 'rgba(241, 245, 249, 0.5)' }}
                            formatter={(value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)}
                        />
                        <Legend wrapperStyle={{ fontSize: '14px', paddingTop: '20px' }} />
                        <Bar dataKey="revenue" fill="#3b82f6" name="Receita" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="expenses" fill="#f59e0b" name="Despesas" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </Card.Content>
    </Card.Container>
  );
};

export default FinancialOverviewChart;