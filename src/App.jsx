import { useEffect, useState } from 'react';
import EmiForm from './components/EmiForm';
import ResultCard from './components/ResultCard';
import BreakdownChart from './components/BreakdownChart';
import HistoryTable from './components/HistoryTable';
import AffordabilityForm from './components/AffordabilityForm';
import AffordabilityResult from './components/AffordabilityResult';
import { calculateEmi, formatCurrency, LIMITS } from './utils/emiCalculator';
import { suggestLoans } from './utils/affordability';
import {
  loadHistory, addToHistory, removeFromHistory, clearHistory,
} from './utils/historyStore';
import {
  loadAffordHistory,
  addAffordEntry,
  removeAffordEntry,
  clearAffordHistory,
} from './utils/affordHistoryStore';
import './App.css';

const INITIAL = { amount: '', rate: '', tenure: '' };
const INITIAL_AFF = { salary: '', affRate: '8.5', foir: 0.4 };

function validate(values) {
  const errs = {};
  const amt = Number(values.amount);
  const rate = Number(values.rate);
  const tenure = Number(values.tenure);

  if (!values.amount) errs.amount = 'Loan amount is required';
  else if (isNaN(amt) || amt < LIMITS.AMOUNT.min)
    errs.amount = `Minimum ₹${LIMITS.AMOUNT.min.toLocaleString('en-IN')}`;
  else if (amt > LIMITS.AMOUNT.max)
    errs.amount = `Maximum ₹${(LIMITS.AMOUNT.max / 10000000).toFixed(0)} Crore`;

  if (!values.rate) errs.rate = 'Interest rate is required';
  else if (isNaN(rate) || rate < LIMITS.RATE.min || rate > LIMITS.RATE.max)
    errs.rate = `Rate must be ${LIMITS.RATE.min}–${LIMITS.RATE.max}%`;

  if (!values.tenure) errs.tenure = 'Tenure is required';
  else if (isNaN(tenure) || tenure < LIMITS.TENURE.min || tenure > LIMITS.TENURE.max)
    errs.tenure = `Tenure must be ${LIMITS.TENURE.min}–${LIMITS.TENURE.max} years`;

  return errs;
}

function validateAff(values) {
  const errs = {};
  const s = Number(values.salary);
  const r = Number(values.affRate);

  if (!values.salary) errs.salary = 'Salary is required';
  else if (isNaN(s) || s < 5000) errs.salary = 'Minimum ₹5,000';
  else if (s > 10000000) errs.salary = 'Maximum ₹1,00,00,000';

  if (!values.affRate) errs.affRate = 'Interest rate is required';
  else if (isNaN(r) || r < LIMITS.RATE.min || r > LIMITS.RATE.max)
    errs.affRate = `Rate must be ${LIMITS.RATE.min}–${LIMITS.RATE.max}%`;

  return errs;
}

export default function App() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  const [affValues, setAffValues] = useState(INITIAL_AFF);
  const [affErrors, setAffErrors] = useState({});
  const [affTouched, setAffTouched] = useState({});
  const [affResult, setAffResult] = useState(null);
  const [affHistory, setAffHistory] = useState([]);

  useEffect(() => {
    setHistory(loadHistory());
    setAffHistory(loadAffordHistory());
  }, []);

  /* ---------- EMI handlers ---------- */
  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors(validate(next));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validate(values));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ amount: true, rate: true, tenure: true });
    if (Object.keys(errs).length === 0) {
      const calc = calculateEmi(values.amount, values.rate, values.tenure);
      setResult(calc);
      setHistory(addToHistory({
        principal: Number(values.amount),
        rate: Number(values.rate),
        tenure: Number(values.tenure),
        emi: calc.emi,
        totalInterest: calc.totalInterest,
      }));
    } else setResult(null);
  };

  const handleReset = () => {
    setValues(INITIAL);
    setErrors({});
    setTouched({});
    setResult(null);
  };

  const handleSelect = (item) => {
    setValues({
      amount: String(item.principal),
      rate: String(item.rate),
      tenure: String(item.tenure),
    });
    setErrors({});
    setTouched({});
    setResult(calculateEmi(item.principal, item.rate, item.tenure));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* ---------- Affordability handlers ---------- */
  const handleAffChange = (e) => {
    const { name, value, type } = e.target;
    const v = type === 'range' ? Number(value) : value;
    const next = { ...affValues, [name]: v };
    setAffValues(next);
    if (affTouched[name]) setAffErrors(validateAff(next));
  };

  const handleAffBlur = (e) => {
    const { name } = e.target;
    setAffTouched((t) => ({ ...t, [name]: true }));
    setAffErrors(validateAff(affValues));
  };

  const handleAffSubmit = (e) => {
    e.preventDefault();
    const errs = validateAff(affValues);
    setAffErrors(errs);
    setAffTouched({ salary: true, affRate: true });

    if (Object.keys(errs).length === 0) {
      const res = suggestLoans(affValues.salary, affValues.affRate, affValues.foir);
      setAffResult(res);
      setAffHistory(addAffordEntry({
        salary: Number(affValues.salary),
        rate: Number(affValues.affRate),
        foir: affValues.foir,
        recommendedPrincipal: res.recommended.principal,
        recommendedTenure: res.recommended.tenure,
        recommendedEmi: res.recommended.emi,
        maxEmi: res.maxEmi,
      }));
    } else {
      setAffResult(null);
    }
  };

  const handleAffReset = () => {
    setAffValues(INITIAL_AFF);
    setAffErrors({});
    setAffTouched({});
    setAffResult(null);
  };

  return (
    <div className="app">
      <header className="hero">
        <h1>Loan EMI Calculator</h1>
        <p>Plan your loan with clarity — monthly EMI, total interest &amp; payoff.</p>
      </header>

      <main className="layout">
        <section className="panel">
          <EmiForm
            values={values}
            errors={errors}
            touched={touched}
            onChange={handleChange}
            onBlur={handleBlur}
            onSubmit={handleSubmit}
            onReset={handleReset}
          />
        </section>
        <section className="panel results">
          <ResultCard result={result} />
          <BreakdownChart result={result} />
        </section>
      </main>

      <HistoryTable
        history={history}
        onSelect={handleSelect}
        onRemove={(id) => setHistory(removeFromHistory(id))}
        onClear={() => setHistory(clearHistory())}
      />

      <div className="section-divider">
        <h2>💡 Loan Affordability Advisor</h2>
        <p>Based on your salary, find a loan amount &amp; tenure you can comfortably repay.</p>
      </div>

      <main className="layout">
        <section className="panel">
          <AffordabilityForm
            values={affValues}
            errors={affErrors}
            touched={affTouched}
            onChange={handleAffChange}
            onBlur={handleAffBlur}
            onSubmit={handleAffSubmit}
            onReset={handleAffReset}
          />
        </section>
        <section className="panel results">
          <AffordabilityResult result={affResult} />
        </section>
      </main>

      <section className="panel history-panel">
        <div className="table-head">
          <h2>
            Affordability History
            <span className="badge">{affHistory.length}</span>
          </h2>
          {affHistory.length > 0 && (
            <div className="table-actions">
              <button
                className="btn ghost small danger"
                onClick={() => setAffHistory(clearAffordHistory())}
              >
                Clear all
              </button>
            </div>
          )}
        </div>
        {affHistory.length === 0 ? (
          <p className="history-empty">
            No affordability checks yet. Run a check above to populate this table.
          </p>
        ) : (
          <div className="table-wrap">
            <table className="history-table">
              <thead>
                <tr>
                  <th className="col-num">#</th>
                  <th className="right">Salary</th>
                  <th className="right">Rate</th>
                  <th className="right">FOIR</th>
                  <th className="right">Max EMI</th>
                  <th className="right">Suggested Loan</th>
                  <th className="right">Tenure</th>
                  <th className="right">EMI</th>
                  <th className="col-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {affHistory.map((item, idx) => (
                  <tr key={item.id}>
                    <td className="col-num">{idx + 1}</td>
                    <td className="right mono">{formatCurrency(item.salary)}</td>
                    <td className="right mono">{item.rate}%</td>
                    <td className="right mono">{Math.round(item.foir * 100)}%</td>
                    <td className="right mono">{formatCurrency(item.maxEmi)}</td>
                    <td className="right mono emi-cell">
                      {formatCurrency(item.recommendedPrincipal)}
                    </td>
                    <td className="right mono">{item.recommendedTenure} yr</td>
                    <td className="right mono interest-cell">
                      {formatCurrency(item.recommendedEmi)}
                    </td>
                    <td className="col-actions">
                      <button
                        className="row-btn danger"
                        onClick={() => setAffHistory(removeAffordEntry(item.id))}
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <footer className="foot">
        <p>EMI = [P × r × (1+r)ⁿ] / [(1+r)ⁿ − 1] • FOIR = Fixed Obligation to Income Ratio</p>
      </footer>
    </div>
  );
}