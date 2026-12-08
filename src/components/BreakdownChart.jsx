import { formatCurrency } from '../utils/emiCalculator';

export default function BreakdownChart({ result }) {
  if (!result) return null;

  const { principal, totalInterest } = result;
  const total = principal + totalInterest;
  const principalPct = Math.round((principal / total) * 100);

  return (
    <div className="breakdown">
      <div
        className="donut"
        style={{
          background: `conic-gradient(
            var(--color-primary) 0% ${principalPct}%,
            var(--color-accent) ${principalPct}% 100%
          )`,
        }}
        aria-label={`Principal ${principalPct}%, Interest ${100 - principalPct}%`}
      >
        <div className="donut-hole">
          <span className="pct">{principalPct}%</span>
          <span className="pct-label">Principal</span>
        </div>
      </div>

      <ul className="legend">
        <li>
          <span className="dot primary" />
          Principal — {formatCurrency(principal)}
        </li>
        <li>
          <span className="dot accent" />
          Interest — {formatCurrency(totalInterest)}
        </li>
      </ul>
    </div>
  );
}