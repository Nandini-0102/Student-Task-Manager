function StatCard({ label, value, helperText }) {
  return (
    <div className="stat-card">
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      {helperText && <div className="stat-helper">{helperText}</div>}
    </div>
  );
}

export default StatCard;
