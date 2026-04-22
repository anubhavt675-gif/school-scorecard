import './StatsBar.css';

function StatsBar({ stats }) {
  const { total, passed, failed, avgScore } = stats;

  return (
    <div className="stats-bar">
      <div className="stat-card stat-card--total">
        <div className="stat-card__body">
          <span className="stat-card__label">Total</span>
          <span className="stat-card__value">{total}</span>
        </div>
      </div>

      <div className="stat-card stat-card--pass">
        <div className="stat-card__body">
          <span className="stat-card__label">Passed</span>
          <span className="stat-card__value">{passed}</span>
        </div>
      </div>

      <div className="stat-card stat-card--fail">
        <div className="stat-card__body">
          <span className="stat-card__label">Avg Score</span>
          <span className="stat-card__value">{avgScore}</span>
        </div>
      </div>
    </div>
  );
}

export default StatsBar;
