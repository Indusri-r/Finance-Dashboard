import { useState, useEffect } from 'react';
import { useAppContext } from '../context/useAppContext';

const TransactionForm = ({ isOpen, onClose }) => {
  const { dispatch, editingId, transactions } = useAppContext();
  const editingTransaction = transactions.find(t => t.id === editingId);

  const [formData, setFormData] = useState({
    date: '',
    amount: '',
    category: '',
    type: 'expense'
  });

  useEffect(() => {
    if (editingTransaction) {
      setFormData({
        date: editingTransaction.date,
        amount: editingTransaction.amount.toString(),
        category: editingTransaction.category,
        type: editingTransaction.type
      });
    } else {
      setFormData({ date: '', amount: '', category: '', type: 'expense' });
    }
  }, [editingTransaction, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const amountNum = parseFloat(formData.amount);
    const newId = editingId || Date.now();

    const transaction = {
      id: newId,
      date: formData.date,
      amount: amountNum,
      category: formData.category,
      type: formData.type
    };

    if (editingId) {
      dispatch({ type: 'UPDATE_TRANSACTION', payload: transaction });
    } else {
      dispatch({ type: 'ADD_TRANSACTION', payload: transaction });
    }

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h3>{editingId ? 'Edit Transaction' : 'Add Transaction'}</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({...formData, date: e.target.value})}
            required
          />
          <input
            type="number"
            placeholder="Amount"
            value={formData.amount}
            onChange={(e) => setFormData({...formData, amount: e.target.value})}
            required
          />

          <select
            value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value})}
            required
          >
            <option value="">Select Category</option>
            <option value="Salary">💰 Salary</option>
            <option value="Freelance">💻 Freelance</option>
            <option value="Food">🍕 Food</option>
            <option value="Shopping">🛒 Shopping</option>
            <option value="Rent">🏠 Rent</option>
            <option value="Utilities">⚡ Utilities</option>
            <option value="Entertainment">🎬 Entertainment</option>
            <option value="Transport">🚗 Transport</option>
            <option value="Investment">📈 Investment</option>
          </select>

          <select
            value={formData.type}
            onChange={(e) => setFormData({...formData, type: e.target.value})}
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <div className="modal-actions">
            <button type="submit">Save</button>
            <button type="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionForm;

