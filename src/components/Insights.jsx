import { useAppContext } from "../context/useAppContext";

const Insights = () => {
  const { transactions } = useAppContext();

  // Top spending category (expenses only)
  const expenseTotals = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});
  const topExpenseCategory = Object.entries(expenseTotals)
    .sort((a, b) => b[1] - a[1])[0];

  // Monthly comparison
  const monthlyData = transactions.reduce((acc, t) => {
    const month = t.date.substring(0, 7); // YYYY-MM
    if (!acc[month]) {
      acc[month] = { income: 0, expense: 0 };
    }
    if (t.type === 'income') {
      acc[month].income += t.amount;
    } else {
      acc[month].expense += t.amount;
    }
    return acc;
  }, {});

  const recentMonths = Object.entries(monthlyData)
    .sort(([a], [b]) => b.localeCompare(a))
    .slice(0, 2)
    .map(([month, data]) => `${month}: Net ${data.income - data.expense}`);

  return (
    <div className="insights-container">
      <h2>Key Insights</h2>
      <div className="insight-cards">
        <div className="insight-card">
          <h4>🏆 Highest Spending Category</h4>
          <p>{topExpenseCategory ? `${topExpenseCategory[0]} (₹${topExpenseCategory[1].toLocaleString()})` : 'No expenses'}</p>
        </div>
        <div className="insight-card">
          <h4>📅 Recent Monthly Net</h4>
          <ul>
            {recentMonths.map((insight, idx) => (
              <li key={idx}>{insight}</li>
            ))}
          </ul>
        </div>
        <div className="insight-card">
          <h4>📊 Total Transactions</h4>
          <p>{transactions.length}</p>
        </div>
      </div>
    </div>
  );
};

export default Insights;
