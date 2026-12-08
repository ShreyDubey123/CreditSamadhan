import InputField from './InputField';
import { formatCurrency } from '../utils/emiCalculator';

export default function Calculator({
  values,
  errors,
  touched,
  onChange,
  onBlur,
  onSubmit,
  onReset,
  liveEmi,
}) {
  return (
    <div className="calc">
      <div className="calc-top">
        <div className="calc-brand">EMI-1000</div>
        <div className="calc-led" aria-hidden="true" />
      </div>

      {/* LCD screen */}
      <div className="lcd">
        <div className="lcd-row">
          <span className="lcd-label">EMI / MONTH</span>
          <span className="lcd-value">
            {liveEmi ? formatCurrency(liveEmi) : '₹ — — —'}
          </span>
        </div>
        <div className="lcd-hint">
          {liveEmi ? 'press CALC to save' : 'enter values below'}
        </div>
      </div>

      {/* Inputs */}
      <form onSubmit={onSubmit} noValidate>
        <div className="calc-inputs">
          <InputField
            label="Amount"
            name="amount"
            value={values.amount}
            onChange={onChange}
            onBlur={onBlur}
            unit="₹"
            min={1000}
            max={10000000}
            step={1000}
            error={touched.amount ? errors.amount : ''}
          />
          <InputField
            label="Rate %"
            name="rate"
            value={values.rate}
            onChange={onChange}
            onBlur={onBlur}
            unit="%"
            min={1}
            max={30}
            step={0.1}
            error={touched.rate ? errors.rate : ''}
          />
          <InputField
            label="Tenure"
            name="tenure"
            value={values.tenure}
            onChange={onChange}
            onBlur={onBlur}
            unit="yr"
            min={1}
            max={30}
            step={1}
            error={touched.tenure ? errors.tenure : ''}
          />
        </div>

        <div className="calc-pad">
          <button type="button" className="key key--ghost" onClick={onReset}>
            AC
          </button>
          <button type="submit" className="key key--primary">
            = CALC
          </button>
        </div>
      </form>
    </div>
  );
}