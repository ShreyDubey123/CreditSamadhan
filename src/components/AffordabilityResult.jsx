import { formatCurrency } from '../utils/emiCalculator';

export default function AffordabilityResult({ result }) {
  if (!result) {
    return (
      <div className="result-card empty">
        <p>Enter your salary and click <strong>Check Affordability</strong> to see suggested loans.</p>
      </div>
    );
  }

  const { recommended, options, maxEmi, salary, foir } = result;

  return (
    <div className="afford-result">
      <div className="emi-hero">
        <span className="label">You can comfortably afford</span>
        <span className="value">{formatCurrency(recommended.principal)}</span>
        <span className="sub">
          at {formatCurrency(recommended.emi)}/mo for {recommended.tenure} years
        </span>
      </div>

      <div className="afford-meta">
        <span>
          Max EMI: <strong>{formatCurrency(maxEmi)}</strong>
        </span>
        <span>
          ({Math.round(foir * 100)}% of {formatCurrency(salary)})
        </span>
      </div>

      <div className="afford-table-wrap">
        <table className="afford-table">
          <thead>
            <tr>
              <th>Tenure</th>
              <th className="right">Loan Amount</th>
              <th className="right">Monthly EMI</th>
              <th className="right">Total Interest</th>
            </tr>
          </thead>
          <tbody>
            {options.map((opt) => (
              <tr
                key={opt.tenure}
                className={opt.tenure === recommended.tenure ? 'recommended' : ''}
              >
                <td>
                  {opt.tenure} yr
                  {opt.tenure === recommended.tenure && (
                    <span className="pill">Best</span>
                  )}
                </td>
                <td className="right mono">{formatCurrency(opt.principal)}</td>
                <td className="right mono emi-cell">{formatCurrency(opt.emi)}</td>
                <td className="right mono interest-cell">
                  {formatCurrency(opt.totalInterest)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="afford-note">
        💡 Recommendation picks the shortest tenure where interest stays under
        1.5× principal — best value without overpaying interest.
      </p>
    </div>
  );
}