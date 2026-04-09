function fmt(n) {
  return '₹' + Math.round(n).toLocaleString('en-IN');
}

function calcEmi() {
  const P = parseFloat(document.getElementById('amount').value);
  const annualRate = parseFloat(document.getElementById('rate').value);
  const years = parseInt(document.getElementById('tenure').value);
  const r = annualRate / 100 / 12;
  const n = years * 12;

  document.getElementById('amt-lbl').textContent = fmt(P);
  document.getElementById('rate-lbl').textContent = annualRate.toFixed(1) + '%';
  document.getElementById('tenure-lbl').textContent = years + (years === 1 ? ' year' : ' years');

  const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalPayment = emi * n;
  const totalInterest = totalPayment - P;
  const pPct = Math.round((P / totalPayment) * 100);
  const iPct = 100 - pPct;

  document.getElementById('emi').textContent = fmt(emi);
  document.getElementById('interest').textContent = fmt(totalInterest);
  document.getElementById('total').textContent = fmt(totalPayment);
  document.getElementById('pbar').style.width = pPct + '%';
  document.getElementById('ibar').style.width = iPct + '%';
  document.getElementById('p-pct').textContent = pPct + '%';
  document.getElementById('i-pct').textContent = iPct + '%';
}

document.getElementById('amount').addEventListener('input', calcEmi);
document.getElementById('rate').addEventListener('input', calcEmi);
document.getElementById('tenure').addEventListener('input', calcEmi);

calcEmi();