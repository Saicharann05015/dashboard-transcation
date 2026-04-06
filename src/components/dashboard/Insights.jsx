import React from 'react';
import { PieChart as PieChartIcon, Activity } from 'lucide-react';
import { formatCurrency } from '../../utils/format';

function Insights({ topCategory, balance }) {
  return (
    <div className="insights-container">
      {/* Top Expense Insight */}
      <div className="insight-card card">
        <div className="icon-box icon-red">
          <PieChartIcon size={20} />
        </div>
        <div className="insight-content">
          <div className="insight-title">Highest Expense</div>
          <div className="insight-desc">
            {topCategory != null ? `${topCategory.name} - ${formatCurrency(topCategory.value)}` : 'Not enough data'}
          </div>
        </div>
      </div>
      
      {/* General Health Insight */}
      <div className="insight-card card">
        <div className="icon-box icon-blue">
          <Activity size={20} />
        </div>
        <div className="insight-content">
          <div className="insight-title">Quick Status</div>
          <div className="insight-desc">
            {balance >= 0 ? "Looking good! You're in the green." : "Warning: Spending is higher than income!"}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Insights;
