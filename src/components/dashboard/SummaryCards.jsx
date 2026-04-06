import React from 'react';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency } from '../../utils/format';

function SummaryCards({ balance, income, expense }) {
  return (
    <div className="summary-cards">
      {/* Balance Card */}
      <div className="summary-card card">
        <div className="summary-header">
          <div className="icon-box icon-blue">
            <Wallet size={20} />
          </div>
        </div>
        <div className="summary-details">
          <span className="summary-title">My Balance</span>
          <span className="summary-value">{formatCurrency(balance)}</span>
        </div>
      </div>

      {/* Income Card */}
      <div className="summary-card card">
        <div className="summary-header">
          <div className="icon-box icon-green">
            <TrendingUp size={20} />
          </div>
        </div>
        <div className="summary-details">
          <span className="summary-title">Total Income</span>
          <span className="summary-value text-success">{formatCurrency(income)}</span>
        </div>
      </div>

      {/* Expense Card */}
      <div className="summary-card card">
        <div className="summary-header">
          <div className="icon-box icon-red">
            <TrendingDown size={20} />
          </div>
        </div>
        <div className="summary-details">
          <span className="summary-title">Total Expenses</span>
          <span className="summary-value text-danger">{formatCurrency(expense)}</span>
        </div>
      </div>
    </div>
  );
}

export default SummaryCards;
