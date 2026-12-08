export const LIMITS = {
  AMOUNT: { min: 1000, max: 100000000 }, // ₹1,000 – ₹10 Crore
  RATE:   { min: 1,    max: 30 },
  TENURE: { min: 1,    max: 30 },
};

export function calculateEmi(principal, annualRate, tenureYears) {
  const P = Number(principal);
  const r = Number(annualRate) / 12 / 100;
  const n = Number(tenureYears) * 12;
  if (!P || !annualRate || !n) return null;

  let emi;
  if (r === 0) emi = P / n;
  else {
    const pow = Math.pow(1 + r, n);
    emi = (P * r * pow) / (pow - 1);
  }

  const totalPayment = emi * n;
  const totalInterest = totalPayment - P;

  return {
    emi: Math.round(emi),
    totalPayment: Math.round(totalPayment),
    totalInterest: Math.round(totalInterest),
    principal: P,
  };
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}