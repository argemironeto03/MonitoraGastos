import React, { useMemo } from 'react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';
import { Expense } from '../types';
import { format, parseISO, startOfDay } from 'date-fns';

const COLORS = ['#FF6B00', '#00A884', '#FFD600', '#FF3B30', '#A855F7', '#10B981', '#F59E0B', '#FFFFFF', '#3F3F46'];

interface DashboardProps {
  expenses: Expense[];
}

export const Dashboard: React.FC<DashboardProps> = ({ expenses }) => {
  const categoryData = useMemo(() => {
    const counts: Record<string, number> = {};
    expenses.forEach(e => {
      counts[e.category] = (counts[e.category] || 0) + e.amount;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [expenses]);

  const dailyData = useMemo(() => {
    const days: Record<string, number> = {};
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return format(d, 'yyyy-MM-dd');
    }).reverse();

    last7Days.forEach(day => days[day] = 0);
    
    expenses.forEach(e => {
      const day = format(parseISO(e.date), 'yyyy-MM-dd');
      if (days[day] !== undefined) {
        days[day] += e.amount;
      }
    });

    return Object.entries(days).map(([day, total]) => ({
      day: format(parseISO(day), 'dd/MM'),
      total
    }));
  }, [expenses]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="bg-surface p-8 rounded-3xl shadow-2xl border border-border">
        <h3 className="text-xs font-black text-white uppercase mb-6 tracking-widest opacity-60">Distribuição Mensal</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={85}
                paddingAngle={8}
                dataKey="value"
                stroke="none"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#18181B', borderRadius: '16px', border: '1px solid #27272A', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.5)' }}
                itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                cursor={{ fill: 'transparent' }}
                formatter={(value: number) => `R$ ${value.toFixed(2)}`} 
              />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', fontWeight: '900', textTransform: 'uppercase', color: '#A1A1AA' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-surface p-8 rounded-3xl shadow-2xl border border-border">
        <h3 className="text-xs font-black text-white uppercase mb-6 tracking-widest opacity-60">Gastos Recentes</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dailyData}>
              <CartesianGrid strokeDasharray="0" vertical={false} stroke="#27272A" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#A1A1AA', fontWeight: '900' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#A1A1AA', fontWeight: '900' }} />
              <Tooltip 
                cursor={{ fill: '#27272A', opacity: 0.4 }}
                contentStyle={{ backgroundColor: '#18181B', borderRadius: '16px', border: '1px solid #27272A', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.5)' }}
                itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                formatter={(value: number) => `R$ ${value.toFixed(2)}`}
              />
              <Bar dataKey="total" fill="#FF6B00" radius={[10, 10, 0, 0]} barSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
