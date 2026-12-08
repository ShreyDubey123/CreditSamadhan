import { formatCurrency } from '../utils/emiCalculator';

export default function ResultCard({ result }) {
  if (!result) {
    return (
      <div className="result-card empty">
        <p>Enter loan details and hit <strong>Calculate EMI</strong> to see your monthly payment.</p>
      </div>
    );
  }

  const { emi, totalInterest, totalPayment, principal } = result;

  return (
    <div className="result-card">
      <div className="emi-hero">
        <span className="label">Monthly EMI</span>
        <span className="value">{formatCurrency(emi)}</span>
      </div>

      <div className="result-grid">
        <div className="stat">
          <span className="stat-label">Principal</span>
          <span className="stat-value">{formatCurrency(principal)}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Total Interest</span>
          <span className="stat-value accent">{formatCurrency(totalInterest)}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Total Payable</span>
          <span className="stat-value">{formatCurrency(totalPayment)}</span>
        </div>
      </div>
    </div>
  );
}