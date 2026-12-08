import { useState, useMemo } from 'react';
import { formatCurrency } from '../utils/emiCalculator';
import { exportHistoryToPdf } from '../utils/pdfExport';

const COLUMNS = [
  { key: 'principal', label: 'Loan Amount', align: 'right' },
  { key: 'rate', label: 'Rate (%)', align: 'right' },
  { key: 'tenure', label: 'Tenure (yr)', align: 'right' },
  { key: 'emi', label: 'Monthly EMI', align: 'right' },
  { key: 'totalInterest', label: 'Total Interest', align: 'right' },
  { key: 'createdAt', label: 'Date', align: 'left' },
];

export default function HistoryTable({ history, onSelect, onRemove, onClear }) {
  const [sort, setSort] = useState({ key: 'createdAt', dir: 'desc' });

  const sorted = useMemo(() => {
    const copy = [...history];
    copy.sort((a, b) => {
      const av = a[sort.key];
      const bv = b[sort.key];
      if (av === bv) return 0;
      const res = av > bv ? 1 : -1;
      return sort.dir === 'asc' ? res : -res;
    });
    return copy;
  }, [history, sort]);

  const toggleSort = (key) => {
    setSort((s) =>
      s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' }
    );
  };

  const handleExport = () => {
    if (!history.length) return;
    exportHistoryToPdf(sorted);
  };

  if (!history.length) {
    return (
      <section className="panel history-panel">
        <div className="table-head">
          <h2>Calculation History</h2>
        </div>
        <p className="history-empty">
          No calculations yet. Each calculation will be added to this sheet.
        </p>
      </section>
    );
  }

  return (
    <section className="panel history-panel">
      <div className="table-head">
        <h2>
          Calculation History <span className="badge">{history.length}</span>
        </h2>
        <div className="table-actions">
          <button className="btn ghost small" onClick={handleExport}>
            📄 Export PDF
          </button>
          <button className="btn ghost small danger" onClick={onClear}>
            Clear all
          </button>
        </div>
      </div>

      <div className="table-wrap">
        <table className="history-table">
          <thead>
            <tr>
              <th className="col-num">#</th>
              {COLUMNS.map((c) => (
                <th
                  key={c.key}
                  className={`sortable ${c.align}`}
                  onClick={() => toggleSort(c.key)}
                >
                  {c.label}
                  <span className="sort-icon">
                    {sort.key === c.key ? (sort.dir === 'asc' ? '▲' : '▼') : '⇅'}
                  </span>
                </th>
              ))}
              <th className="col-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((item, idx) => (
              <tr key={item.id}>
                <td className="col-num">{idx + 1}</td>
                <td className="right mono">{formatCurrency(item.principal)}</td>
                <td className="right mono">{item.rate}%</td>
                <td className="right mono">{item.tenure}</td>
                <td className="right mono emi-cell">{formatCurrency(item.emi)}</td>
                <td className="right mono interest-cell">
                  {formatCurrency(item.totalInterest)}
                </td>
                <td className="left muted">
                  {new Date(item.createdAt).toLocaleString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </td>
                <td className="col-actions">
                  <button
                    className="row-btn"
                    title="Load this calculation"
                    onClick={() => onSelect(item)}
                  >
                    Load
                  </button>
                  <button
                    className="row-btn danger"
                    title="Delete"
                    onClick={() => onRemove(item.id)}
                  >
                    ✕
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}