const SummaryCard = ({ title, value, type }) => {
  const getTypeColor = () => {
    switch (type) {
      case 'income': return '#10b981';
      case 'expense': return '#ef4444';
      case 'balance': return value >= 0 ? '#10b981' : '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <div className={`summary-card ${type}`} style={{ '--card-color': getTypeColor() }}>
      <h4>{title}</h4>
      <div className="card-value">
        ₹{Math.abs(value).toLocaleString()}
        <span className={`trend ${value >= 0 ? 'positive' : 'negative'}`}>
          {value >= 0 ? '↑' : '↓'}
        </span>
      </div>
    </div>
  );
};

export default SummaryCard;
