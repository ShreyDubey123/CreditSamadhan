import { formatCurrency } from '../utils/emiCalculator';

export default function HistorySidebar({
  history,
  onSelect,
  onRemove,
  onClear,
  open,
  onClose,
}) {
  return (
    <>
      {/* Backdrop only on mobile */}
      {open && <div className="drawer-backdrop" onClick={onClose} />}

      <aside className={`history ${open ? 'open' : ''}`}>
        <div className="history-head">
          <h3>Recent Calculations</h3>
          <div className="history-actions">
            {history.length > 0 && (
              <button className="link-btn" onClick={onClear}>
                Clear all
              </button>
            )}
            <button className="icon-btn close" onClick={onClose} aria-label="Close">
              ✕
            </button>
          </div>
        </div>

        {history.length === 0 ? (
          <p className="history-empty">
            No calculations yet. Your saved EMIs will appear here.
          </p>
        ) : (
          <ul className="history-list">
            {history.map((item) => (
              <li key={item.id} className="history-item">
                <button
                  className="history-main"
                  onClick={() => {
                    onSelect(item);
                    onClose();
                  }}
                  title="Load these values"
                >
                  <div className="history-row">
                    <span className="h-amount">{formatCurrency(item.principal)}</span>
                    <span className="h-emi">{formatCurrency(item.emi)}/mo</span>
                  </div>
                  <div className="history-row sub">
                    <span>
                      {item.rate}% • {item.tenure} yr
                    </span>
                    <span className="h-time">
                      {new Date(item.createdAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                </button>

                <button
                  className="icon-btn del"
                  onClick={() => onRemove(item.id)}
                  aria-label="Remove"
                  title="Remove"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </>
  );
}