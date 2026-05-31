import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface EmployeePerformanceChartProps {
  data: any[];
  title?: string;
}

export const EmployeePerformanceChart: React.FC<EmployeePerformanceChartProps> = ({ data, title }) => {
  return (
    <div className="luxury-card p-6">
      <h3 className="text-sm font-bold text-gold uppercase tracking-widest mb-4">{title || 'Performance'}</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis dataKey="employee_name" stroke="#666" />
            <YAxis stroke="#666" />
            <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }} />
            <Bar dataKey="total_revenue" fill="#c5a059" name="Revenue" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
