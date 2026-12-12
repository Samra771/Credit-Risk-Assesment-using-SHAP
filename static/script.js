const form = document.getElementById('form');
const btn = document.getElementById('submit');
const box = document.getElementById('result');
const needle = document.getElementById('needle');
const tick = document.getElementById('tick');
const pctEl = document.getElementById('pct');
const verdict = document.getElementById('verdict');
const note = document.getElementById('note');
const errEl = document.getElementById('error');
const ratioEl = document.getElementById('ratio');

const INT_FIELDS = ['person_age', 'cb_person_cred_hist_length'];
const FLOAT_FIELDS = ['person_income', 'person_emp_length', 'loan_amnt', 'loan_int_rate'];

function ratio() {
  const income = parseFloat(form.person_income.value);
  const loan = parseFloat(form.loan_amnt.value);
  return income > 0 && loan >= 0 ? Math.round((loan / income) * 100) / 100 : 0;
}
function updateRatio() { ratioEl.textContent = ratio().toFixed(2); }
form.person_income.addEventListener('input', updateRatio);
form.loan_amnt.addEventListener('input', updateRatio);
updateRatio();

const angle = p => -90 + Math.min(Math.max(p, 0), 1) * 180;

function countUp(to, ms = 1200) {
  const start = performance.now();
  (function frame(now) {
    const t = Math.min((now - start) / ms, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    pctEl.textContent = (to * eased).toFixed(1);
    if (t < 1) requestAnimationFrame(frame);
  })(start);
}

function showResult(data) {
  const p = data.default_probability, th = data.threshold, high = data.default_prediction === 1;
  tick.style.transform = `rotate(${angle(th)}deg)`;
  tick.classList.add('on');
  needle.style.transform = `rotate(${angle(p)}deg)`;
  countUp(p * 100);

  box.classList.remove('low', 'high');
  box.classList.add(high ? 'high' : 'low');
  verdict.textContent = high ? 'High risk' : 'Low risk';
  verdict.classList.remove('pop'); void verdict.offsetWidth; verdict.classList.add('pop');
  note.textContent = high
    ? `This is above the ${(th * 100).toFixed(1)}% cutoff (the dark mark on the dial), so the model expects a default.`
    : `This is below the ${(th * 100).toFixed(1)}% cutoff (the dark mark on the dial), so the model expects repayment.`;
}

function showError(msg) {
  errEl.textContent = msg;
  errEl.hidden = false;
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  errEl.hidden = true;
  if (!form.reportValidity()) return;

  const payload = {};
  new FormData(form).forEach((v, k) => {
    payload[k] = INT_FIELDS.includes(k) ? parseInt(v, 10) : FLOAT_FIELDS.includes(k) ? parseFloat(v) : v;
  });
  payload.loan_percent_income = ratio();

  btn.disabled = true;
  btn.classList.add('loading');
  btn.querySelector('.label').textContent = 'Assessing';

  try {
    const res = await fetch('/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error(res.status === 422
      ? 'Some values were rejected. Check each field and try again.'
      : `The server returned an error (${res.status}). Try again in a moment.`);
    showResult(await res.json());
  } catch (err) {
    showError(err instanceof TypeError ? 'Could not reach the server. Check your connection and try again.' : err.message);
  } finally {
    btn.disabled = false;
    btn.classList.remove('loading');
    btn.querySelector('.label').textContent = 'Assess risk again';
  }
});
