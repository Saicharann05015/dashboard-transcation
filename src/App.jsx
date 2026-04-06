import React, { useState, useEffect } from 'react';

import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import SummaryCards from './components/dashboard/SummaryCards';
import Charts from './components/dashboard/Charts';
import Insights from './components/dashboard/Insights';
import TransactionsTable from './components/transactions/TransactionsTable';
import AddTransactionModal from './components/transactions/AddTransactionModal';

import './index.css';

// mock data to start with
const startingData = [
  { id: 1, date: '2026-04-01', amount: 5000, category: 'Salary', type: 'income', name: 'Tech Company Inc' },
  { id: 2, date: '2026-04-02', amount: 1500, category: 'Housing', type: 'expense', name: 'Monthly Rent' },
  { id: 3, date: '2026-04-03', amount: 200, category: 'Food', type: 'expense', name: 'Grocery Store' },
  { id: 4, date: '2026-04-04', amount: 100, category: 'Transport', type: 'expense', name: 'Gas Station' },
  { id: 5, date: '2026-04-05', amount: 300, category: 'Entertainment', type: 'expense', name: 'Movie & Dinner' },
  { id: 6, date: '2026-04-05', amount: 800, category: 'Freelance', type: 'income', name: 'Design Gig' },
];

function App() {
  const [userRole, setUserRole] = useState('Admin');
  const [allTransactions, setAllTransactions] = useState(() => {
    // get data from local storage if it exists
    const savedData = localStorage.getItem('my_finance_app_data');
    if (savedData) {
      return JSON.parse(savedData);
    }
    return startingData;
  });
  
  const [searchText, setSearchText] = useState('');
  const [currentFilter, setCurrentFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);

  // save to local storage whenever transactions change
  useEffect(() => {
    localStorage.setItem('my_finance_app_data', JSON.stringify(allTransactions));
  }, [allTransactions]);

  // calculate totals
  let incomeTotal = 0;
  let expenseTotal = 0;
  
  allTransactions.forEach(item => {
    if (item.type === 'income') {
      incomeTotal += item.amount;
    } else {
      expenseTotal += item.amount;
    }
  });
  
  const totalBalance = incomeTotal - expenseTotal;

  // prepare data for the area chart
  const groupedByDate = {};
  allTransactions.forEach(t => {
    if (!groupedByDate[t.date]) {
      groupedByDate[t.date] = { date: t.date, income: 0, expense: 0, balance: 0 };
    }
    groupedByDate[t.date][t.type] += t.amount;
  });
  
  // convert to array and sort it
  const sortedDates = Object.values(groupedByDate).sort((a, b) => new Date(a.date) - new Date(b.date));
  
  let runningBalance = 0;
  const chartTrendData = sortedDates.map(day => {
    runningBalance += (day.income - day.expense);
    return { ...day, balance: runningBalance };
  });

  // prepare data for the pie chart (only expenses)
  const expenseTransactions = allTransactions.filter(item => item.type === 'expense');
  const groupedCategories = {};
  
  expenseTransactions.forEach(item => {
    if (groupedCategories[item.category]) {
      groupedCategories[item.category] += item.amount;
    } else {
      groupedCategories[item.category] = item.amount;
    }
  });
  
  const chartSpendingData = Object.keys(groupedCategories).map(catKey => {
    return { name: catKey, value: groupedCategories[catKey] };
  }).sort((a, b) => b.value - a.value);

  // find highest expense category
  const topExpense = chartSpendingData.length > 0 ? chartSpendingData[0] : null;

  return (
    <div className="app-container">
      <Sidebar />

      {/* right side content */}
      <main className="main-content">
        <Header role={userRole} setRole={setUserRole} />

        <div className="dashboard-grid animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <SummaryCards 
            balance={totalBalance} 
            income={incomeTotal} 
            expense={expenseTotal} 
          />

          <Charts 
            trendData={chartTrendData} 
            spendingData={chartSpendingData} 
          />

          <Insights 
            topCategory={topExpense} 
            balance={totalBalance} 
          />

          <TransactionsTable 
            data={allTransactions}
            role={userRole}
            searchText={searchText}
            setSearchText={setSearchText}
            filter={currentFilter}
            setFilter={setCurrentFilter}
            openModal={() => setShowModal(true)}
          />
        </div>
      </main>

      {/* modal for adding new transactions */}
      {showModal && (
        <AddTransactionModal 
          role={userRole} 
          closeModal={() => setShowModal(false)} 
          setTransactions={setAllTransactions} 
        />
      )}
    </div>
  );
}

export default App;
