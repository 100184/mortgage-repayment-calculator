const form = document.getElementById('mortgage-form');
const results = document.getElementById('results');
const clearBtn = document.getElementById('clear');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const amount = parseFloat(document.getElementById('amount').value);
  const term = parseFloat(document.getElementById('term').value);
  const rate = parseFloat(document.getElementById('rate').value) / 100 / 12;
  const months = term * 12;
  const type = document.querySelector('input[name="type"]:checked').value;

  if (!amount || !term || !rate) {
    alert("Please fill in all fields.");
    return;
  }

  let monthlyPayment, totalRepayment;

  if (type === "repayment") {
    monthlyPayment = (amount * rate) / (1 - Math.pow(1 + rate, -months));
    totalRepayment = monthlyPayment * months;
  } else {
    monthlyPayment = amount * rate;
    totalRepayment = monthlyPayment * months;
  }

  results.innerHTML = `
    <div class="results-box">
      <h2>Your results</h2>
      <p>Your results are based on the information you provided.</p>
      <div class="result-value">£${monthlyPayment.toFixed(2)}</div>
      <p>Monthly repayments</p>
      <div class="result-value">£${totalRepayment.toFixed(2)}</div>
      <p>Total you'll repay over the term</p>
    </div>
  `;
});

clearBtn.addEventListener('click', () => {
  form.reset();
  results.innerHTML = `
    <div class="empty">
      <h2>Results shown here</h2>
      <p>
        Complete the form and click <strong>“Calculate repayments”</strong> to see what
        your monthly repayments would be.
      </p>
    </div>
  `;
});
