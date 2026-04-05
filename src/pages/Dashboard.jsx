import { useState } from 'react';
import { useAppContext } from "../context/useAppContext";
import SummaryCard from "../components/SummaryCard";
import ChartSection from "../components/ChartSection";
import TransactionTable from "../components/TransactionTable";
import RoleSwitcher from "../components/RoleSwitcher";
import TransactionForm from "../components/TransactionForm";
import Insights from "../components/Insights";

const Dashboard = () => {
  const { role, dispatch, getSummary, getFilteredTransactions } = useAppContext();
  const [showAddForm, setShowAddForm] = useState(false);
  const summary = getSummary();

  const handleExport = () => {
    const dataStr = "Date,Amount,Category,Type\n" + 
      getFilteredTransactions().map(t => 
        `${t.date},${t.amount},${t.category},${t.type}`
      ).join('\n');
    const dataUri = 'data:text/csv;charset=utf-8,' + encodeURIComponent(dataStr);
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', 'transactions.csv');
    linkElement.click();
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Finance Dashboard</h1>
        <RoleSwitcher />
        {role === "admin" && (
          <div className="admin-controls">
            <button 
              className="add-btn"
              onClick={() => {
                dispatch({ type: 'SET_EDITING', payload: null });
                setShowAddForm(true);
              }}
            >
              ➕ New Transaction
            </button>
            <button className="export-btn" onClick={handleExport}>
              📊 Export CSV
            </button>
          </div>
        )}
      </header>

      <section className="summary-grid">
        <SummaryCard title="Total Balance" value={summary.balance} type="balance" />
        <SummaryCard title="Income" value={summary.income} type="income" />
        <SummaryCard title="Expenses" value={summary.expense} type="expense" />
      </section>

      <section className="charts-section">
        <ChartSection />
      </section>

      <section className="transactions-section">
        <TransactionTable />
      </section>

      <section className="insights-section">
        <Insights />
      </section>

      <TransactionForm isOpen={showAddForm} onClose={() => setShowAddForm(false)} />
    </div>
  );
};

export default Dashboard;

