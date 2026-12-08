export function principalFromEmi(emi, annualRate, tenureYears) {
  const r = annualRate / 12 / 100;
  const n = tenureYears * 12;
  if (r === 0) return emi * n;
  const pow = Math.pow(1 + r, n);
  return (emi * (pow - 1)) / (r * pow);
}

export const TENURE_OPTIONS = [5, 10, 15, 20, 25, 30];

export function suggestLoans(salary, rate, foir = 0.4) {
  const S = Number(salary);
  const r = Number(rate);
  if (!S || !r) return null;

  const maxEmi = Math.round(S * foir);

  const options = TENURE_OPTIONS.map((yr) => {
    const principal = Math.round(principalFromEmi(maxEmi, r, yr));
    const totalPayment = maxEmi * yr * 12;
    const totalInterest = totalPayment - principal;
    return {
      tenure: yr,
      principal,
      emi: maxEmi,
      totalInterest: Math.round(totalInterest),
      totalPayment: Math.round(totalPayment),
    };
  });

  let recommended = options[options.length - 1];
  for (const opt of options) {
    if (opt.totalInterest <= opt.principal * 1.5) {
      recommended = opt;
      break;
    }
  }

  return {
    salary: S,
    rate: r,
    foir,
    maxEmi,
    options,
    recommended,
  };
}