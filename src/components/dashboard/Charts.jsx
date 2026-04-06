import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { formatCurrency } from '../../utils/format';

// basic pleasant colors instead of complex generated ones
const PIE_COLORS = ['#0d6efd', '#dc3545', '#ffc107', '#198754', '#6f42c1', '#0dcaf0'];

function Charts({ trendData, spendingData }) {
  return (
    <>
      <div className="chart-container card">
        <h2 className="chart-title">Balance Trend</h2>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#dee2e6" />
            <XAxis dataKey="date" stroke="#6c757d" />
            <YAxis stroke="#6c757d" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#fff', borderRadius: '5px', border: '1px solid #dee2e6' }}
            />
            <Area type="monotone" dataKey="balance" stroke="#0d6efd" fill="#e7f1ff" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="pie-chart-container card">
        <h2 className="chart-title">Spending Breakdown</h2>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={spendingData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {spendingData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: '#fff', borderRadius: '5px', border: '1px solid #dee2e6' }}
              formatter={(value) => formatCurrency(value)}
            />
            <Legend verticalAlign="bottom" height={36} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}

export default Charts;
