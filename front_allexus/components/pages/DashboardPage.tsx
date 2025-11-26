import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Role } from '../../types';
import { UsersIcon, TurmasIcon, InadimplenciaIcon, BuildingOfficeIcon, BanknotesIcon, UserAddIcon, TickCircleIcon } from '../icons';
import StatCard from '../dashboard/StatCard';

// API
import { getSuperAdminDashboardStats } from '../../lib/api';

// Admin components
import TopStudents from '../dashboard/TopStudents';
import FinancialOverviewChart from '../dashboard/FinancialOverviewChart';
import StudentProportionsChart from '../dashboard/StudentProportionsChart';
import ShiftProportionsChart from '../dashboard/ShiftProportionsChart';
import AverageGrades from '../dashboard/AverageGrades';

// Super Admin components
import RecentActivity from '../dashboard/RecentActivity';
import PlanDistributionChart from '../dashboard/PlanDistributionChart';
import UserDistributionChart from '../dashboard/UserDistributionChart';

const SuperAdminDashboard: React.FC = () => {
    const [stats, setStats] = useState<any | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await getSuperAdminDashboardStats();
                setStats(data);
            } catch (error) {
                console.error("Failed to fetch super admin stats", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchStats();
    }, []);
    
    if (isLoading || !stats) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-28 bg-slate-200 rounded-xl animate-pulse"></div>
                ))}
            </div>
        );
    }

    return (
        <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-6">Dashboard Super Admin</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
                <div className="lg:col-span-2 space-y-4 lg:space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
                         <StatCard value={String(stats.totalTenants)} title="Total de Escolas" icon={BuildingOfficeIcon} color="stat-blue" />
                         <StatCard value={stats.monthlyRevenue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} title="Receita Mensal" icon={BanknotesIcon} color="stat-green" />
                         <StatCard value={`+${stats.newUsers}`} title="Novos Usuários" icon={UserAddIcon} color="stat-yellow" />
                         <StatCard value={String(stats.activePlans)} title="Planos Premium" icon={TickCircleIcon} color="stat-red" />
                    </div>
                    <FinancialOverviewChart />
                </div>
                <div className="lg:col-span-1 space-y-4 lg:space-y-6">
                    <RecentActivity />
                    <PlanDistributionChart />
                    <UserDistributionChart />
                </div>
            </div>
        </div>
    );
};

const AdminDashboard: React.FC = () => {
    return (
      <div>
        <h2 className="text-3xl font-bold text-slate-800 mb-6">Dashboard</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard value="274" title="Alunos" icon={UsersIcon} color="stat-green" />
              <StatCard value="18" title="Turmas" icon={TurmasIcon} color="stat-yellow" />
              <StatCard value="R$ 750" title="Inadimplência" icon={InadimplenciaIcon} color="stat-red" />
            </div>
            <FinancialOverviewChart />
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <StudentProportionsChart />
                <ShiftProportionsChart />
            </div>
          </div>
          {/* Right Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <TopStudents />
            <AverageGrades />
          </div>
        </div>
      </div>
    );
  };
  

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  
  if (user?.role === Role.SUPER_ADMIN) {
      return <SuperAdminDashboard />;
  }

  // Default to Admin dashboard for Role.ADMIN
  return <AdminDashboard />;
};

export default DashboardPage;
