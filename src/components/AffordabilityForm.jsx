import { LIMITS } from '../utils/emiCalculator';

export default function AffordabilityForm({
  values, errors, touched, onChange, onBlur, onSubmit, onReset,
}) {
  const emiPct = Math.round(values.foir * 100);

  return (
    <form className="emi-form" onSubmit={onSubmit} noValidate>
      <h2>Loan Affordability Check</h2>
      <p className="form-sub">
        Tell us your monthly salary and we'll suggest a comfortable loan amount,
        tenure, and EMI.
      </p>

      <div className="field">
        <label htmlFor="salary">Monthly Net Salary</label>
        <div className={`input-wrap ${touched.salary && errors.salary ? 'has-error' : ''}`}>
          <input
            id="salary"
            name="salary"
            type="number"
            inputMode="decimal"
            value={values.salary}
            onChange={onChange}
            onBlur={onBlur}
            min={5000}
            max={10000000}
            step={1000}
            aria-invalid={!!(touched.salary && errors.salary)}
          />
          <span className="unit">₹</span>
        </div>
        {touched.salary && errors.salary ? (
          <p className="error">{errors.salary}</p>
        ) : (
          <p className="hint">Take-home after tax &amp; PF</p>
        )}
      </div>

      <div className="field">
        <label htmlFor="affRate">Expected Interest Rate (Annual)</label>
        <div className={`input-wrap ${touched.affRate && errors.affRate ? 'has-error' : ''}`}>
          <input
            id="affRate"
            name="affRate"
            type="number"
            inputMode="decimal"
            value={values.affRate}
            onChange={onChange}
            onBlur={onBlur}
            min={LIMITS.RATE.min}
            max={LIMITS.RATE.max}
            step={0.1}
          />
          <span className="unit">%</span>
        </div>
        {touched.affRate && errors.affRate ? (
          <p className="error">{errors.affRate}</p>
        ) : (
          <p className="hint">Home loans: 8–9%, Personal: 11–15%</p>
        )}
      </div>

      <div className="field">
        <label htmlFor="foir">
          Max EMI Burden
          <span className="foir-value">{emiPct}% of salary</span>
        </label>
        <input
          id="foir"
          name="foir"
          type="range"
          min={0.2}
          max={0.6}
          step={0.05}
          value={values.foir}
          onChange={onChange}
          className="slider"
        />
        <div className="slider-labels">
          <span>20% Conservative</span>
          <span>60% Aggressive</span>
        </div>
        <p className="hint">
          Banks typically allow 40–50% (FOIR). Keep it ≤ 40% for safety.
        </p>
      </div>

      <div className="btn-row">
        <button type="submit" className="btn primary">Check Affordability</button>
        <button type="button" className="btn ghost" onClick={onReset}>Reset</button>
      </div>
    </form>
  );
}