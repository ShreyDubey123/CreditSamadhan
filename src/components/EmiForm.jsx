import InputField from './InputField';

export default function EmiForm({
  values,
  errors,
  touched,
  onChange,
  onBlur,
  onSubmit,
  onReset,
}) {
  return (
    <form className="emi-form" onSubmit={onSubmit} noValidate>
      <h2>Loan Details</h2>

      <InputField
        label="Loan Amount"
        name="amount"
        value={values.amount}
        onChange={onChange}
        onBlur={onBlur}
        unit="₹"
        min={1000}
        max={10000000}
        step={1000}
        error={touched.amount ? errors.amount : ''}
        hint="Min ₹1,000 – Max ₹1 Crore"
      />

      <InputField
        label="Interest Rate (Annual)"
        name="rate"
        value={values.rate}
        onChange={onChange}
        onBlur={onBlur}
        unit="%"
        min={1}
        max={30}
        step={0.1}
        error={touched.rate ? errors.rate : ''}
        hint="Between 1% and 30%"
      />

      <InputField
        label="Tenure"
        name="tenure"
        value={values.tenure}
        onChange={onChange}
        onBlur={onBlur}
        unit="yrs"
        min={1}
        max={30}
        step={1}
        error={touched.tenure ? errors.tenure : ''}
        hint="Between 1 and 30 years"
      />

      <div className="btn-row">
        <button type="submit" className="btn primary">Calculate EMI</button>
        <button type="button" className="btn ghost" onClick={onReset}>Reset</button>
      </div>
    </form>
  );
}