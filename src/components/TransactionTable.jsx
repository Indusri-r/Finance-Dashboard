import { useState } from 'react';
import { useAppContext } from '../context/useAppContext';
import TransactionForm from './TransactionForm';

const TransactionTable = () => {
  const { 
    role, 
    filters, 
    dispatch, 
    getFilteredTransactions 
  } = useAppContext();
  const [showForm, setShowForm] = useState(false);

  const filteredTransactions = getFilteredTransactions();

  const handleSort = (field) => {
    if (filters.sortBy === field) {
      dispatch({ 
        type: 'SET_FILTERS', 
        payload: { sortOrder: filters.sortOrder === 'desc' ? 'asc' : 'desc' } 
      });
    } else {
      dispatch({ 
        type: 'SET_FILTERS', 
        payload: { sortBy: field, sortOrder: 'desc' } 
      });
    }
  };

  const handleEdit = (id) => {
    dispatch({ type: 'SET_EDITING', payload: id });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) {
      dispatch({ type: 'DELETE_TRANSACTION', payload: id });
    }
  };

  return (
    <div className="transactions-container">
      <div className="table-header">
        <h2>Transactions ({filteredTransactions.length})</h2>
        {role === 'admin' && (
          <button 
            className="add-btn" 
            onClick={() => {
              dispatch({ type: 'SET_EDITING', payload: null });
              setShowForm(true);
            }}
          >
            ➕ New Transaction
          </button>
        )}
      </div>

      <div className="table-controls">
        <input
          type="text"
          placeholder="Search by category or date..."
          value={filters.search}
          onChange={(e) => dispatch({ type: 'SET_FILTERS', payload: { search: e.target.value } })}
          className="search-input"
        />
        <select 
          value={filters.typeFilter}
          onChange={(e) => dispatch({ type: 'SET_FILTERS', payload: { typeFilter: e.target.value } })}
          className="filter-select"
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <div className="sort-controls">
          <button 
            className={`sort-btn ${filters.sortBy === 'date' ? 'active' : ''}`}
            onClick={() => handleSort('date')}
          >
            Date {filters.sortOrder === 'desc' ? '↓' : '↑'}
          </button>
          <button 
            className={`sort-btn ${filters.sortBy === 'amount' ? 'active' : ''}`}
            onClick={() => handleSort('amount')}
          >
            Amount {filters.sortOrder === 'desc' ? '↓' : '↑'}
          </button>
        </div>
      </div>

      {filteredTransactions.length === 0 ? (
        <div className="empty-state">
          No transactions match your filters. Try adjusting the search or filters above.
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Amount</th>
                <th>Category</th>
                <th>Type</th>
                {role === 'admin' && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((t) => (
                <tr key={t.id}>
                  <td>{t.date}</td>
                  <td className={`amount ${t.type}`}>{t.type === 'income' ? '+' : '-'}{t.amount}</td>
                  <td>{t.category}</td>
                  <td className={`type ${t.type}`}>{t.type}</td>
                  {role === 'admin' && (
                    <td className="actions">
                      <button 
                        className="edit-btn" 
                        onClick={() => handleEdit(t.id)}
                      >
                        ✏️
                      </button>
                      <button 
                        className="delete-btn"
                        onClick={() => handleDelete(t.id)}
                      >
                        🗑️
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <TransactionForm isOpen={showForm} onClose={() => setShowForm(false)} />
    </div>
  );
};

export default TransactionTable;
