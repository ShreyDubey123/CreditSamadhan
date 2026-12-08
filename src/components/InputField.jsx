export default function InputField({
  label,
  name,
  value,
  onChange,
  onBlur,
  unit,
  min,
  max,
  step,
  error,
  hint,
}) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <div className={`input-wrap ${error ? 'has-error' : ''}`}>
        <input
          id={name}
          name={name}
          type="number"
          inputMode="decimal"
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          min={min}
          max={max}
          step={step}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
        />
        {unit && <span className="unit">{unit}</span>}
      </div>
      {error ? (
        <p className="error" id={`${name}-error`}>{error}</p>
      ) : hint ? (
        <p className="hint">{hint}</p>
      ) : null}
    </div>
  );
}