import React from 'react';
import { Search, Plus } from 'lucide-react';
import { formatCurrency } from '../../utils/format';

function TransactionsTable({ 
  data, role, searchText, setSearchText, filter, setFilter, openModal 
}) {
  
  // filter logic
  let filteredList = data.filter(item => {
    if (filter === 'all') return true;
    return item.type === filter;
  });
  
  // search logic
  filteredList = filteredList.filter(item => {
    const nameMatch = item.name.toLowerCase().includes(searchText.toLowerCase());
    const catMatch = item.category.toLowerCase().includes(searchText.toLowerCase());
    return nameMatch || catMatch;
  });
  
  // sort by newest date
  filteredList.sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="transactions-container card">
      <div className="transactions-header">
        <h2 className="chart-title">Recent Transactions</h2>
        <div className="transactions-actions">
          
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '10px', top: '10px', color: 'gray' }} />
            <input 
              type="text" 
              placeholder="Search..." 
              className="search-input"
              style={{ paddingLeft: '32px' }}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>
          
          <select 
            className="search-input" 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          
          {/* Only show 'Add' if user is admin */}
          {role === 'Admin' && (
            <button className="btn btn-primary" onClick={openModal}>
              <Plus size={16} />
              Add
            </button>
          )}
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th>Type</th>
              <th style={{ textAlign: 'right' }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {filteredList.length > 0 ? (
              filteredList.map((tx) => (
                <tr key={tx.id}>
                  <td style={{ color: 'gray', fontSize: '14px' }}>
                    {new Date(tx.date).toLocaleDateString()}
                  </td>
                  <td style={{ fontWeight: 500 }}>{tx.name}</td>
                  <td style={{ color: 'gray' }}>{tx.category}</td>
                  <td>
                    <span className={`badge badge-${tx.type}`}>
                      {tx.type === 'income' ? 'Income' : 'Expense'}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 600, color: tx.type === 'income' ? 'green' : 'black' }}>
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '30px', color: 'gray' }}>
                  No records to show.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TransactionsTable;
