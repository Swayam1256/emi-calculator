
import { useMemo, useState } from 'react';
import {
  Calculator,
  IndianRupee,
  Percent,
  CalendarDays,
  RotateCcw,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';

const INITIAL_VALUES = {
  amount: '500000',
  rate: '10.5',
  tenure: '5',
};

const EMPTY_VALUES = {
  amount: '',
  rate: '',
  tenure: '',
};

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

// Validate all input values
function validateInputs({ amount, rate, tenure }) {
  if (!amount.trim() || !rate.trim() || !tenure.trim()) {
    return 'Please fill in all loan details.';
  }

  const principal = Number(amount);
  const annualRate = Number(rate);
  const years = Number(tenure);

  if (!Number.isFinite(principal) || principal <= 0) {
    return 'Enter a valid loan amount greater than ₹0.';
  }

  if (!Number.isInteger(principal)) {
    return 'Loan amount must be a whole number.';
  }

  if (
    !Number.isFinite(annualRate) ||
    annualRate < 0 ||
    annualRate > 100
  ) {
    return 'Enter an interest rate between 0% and 100%.';
  }

  if (
    !Number.isFinite(years) ||
    years < 1 / 12 ||
    years > 30
  ) {
    return 'Enter a loan tenure between 1 month and 30 years.';
  }

  return '';
}

// Calculate monthly EMI
function calculateEMI(principal, annualRate, months) {
  const monthlyRate = annualRate / 1200;

  if (monthlyRate === 0) {
    return principal / months;
  }

  const factor = Math.pow(1 + monthlyRate, months);

  return (
    (principal * monthlyRate * factor) /
    (factor - 1)
  );
}

export default function App() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [calculated, setCalculated] = useState(true);
  const [error, setError] = useState('');

  const { amount, rate, tenure } = values;

  // Update individual input fields
  function handleChange(event) {
    const { name, value } = event.target;

    setValues((previous) => ({
      ...previous,
      [name]: value,
    }));

    setCalculated(false);
    setError('');
  }

  // Reset every field to blank
  function handleReset() {
    setValues(EMPTY_VALUES);
    setCalculated(false);
    setError('');
  }

  // Calculate EMI when the form is submitted
  function handleCalculate(event) {
    event.preventDefault();

    const validationError = validateInputs(values);

    if (validationError) {
      setError(validationError);
      setCalculated(false);
      return;
    }

    setError('');
    setCalculated(true);
  }

  // Calculate result only when inputs are valid and submitted
  const result = useMemo(() => {
    if (!calculated || validateInputs(values)) {
      return null;
    }

    const principal = Number(amount);
    const annualRate = Number(rate);
    const years = Number(tenure);

    // Convert years into whole monthly instalments
    const months = Math.round(years * 12);

    const emi = calculateEMI(
      principal,
      annualRate,
      months
    );

    const totalPayment = emi * months;
    const totalInterest = Math.max(
      0,
      totalPayment - principal
    );

    if (
      !Number.isFinite(emi) ||
      !Number.isFinite(totalPayment)
    ) {
      return null;
    }

    return {
      emi,
      principal,
      totalInterest,
      totalPayment,
      months,
    };
  }, [values, calculated, amount, rate, tenure]);

  const principalPercentage = result
    ? (result.principal / result.totalPayment) * 100
    : 0;

  const interestPercentage = result
    ? (result.totalInterest / result.totalPayment) * 100
    : 0;

  return (
    <div className="page-shell">
      <header className="topbar">
        <a
          className="brand"
          href="#home"
          aria-label="Credit Samadhaan home"
        >
          <span className="brand-mark">
            <span className="brand-inner">C</span>
          </span>

          <span className="brand-copy">
            <strong>
              CREDIT
              <br />
              SAMADHAAN
            </strong>
            <small>We Fix Credit Score</small>
          </span>
        </a>

        <span className="header-tag">
          <ShieldCheck size={15} />
          Simple &amp; transparent calculations
        </span>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">
              PLAN YOUR LOAN SMARTER
            </span>

            <h1>EMI Calculator</h1>

            <p>
              Get a clear picture of your monthly loan
              payments before you make a decision.
            </p>

            <div className="hero-points">
              <span>
                <span className="dot" />
                Quick calculation
              </span>

              <span>
                <span className="dot" />
                No hidden charges
              </span>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="art-circle circle-one" />
            <div className="art-circle circle-two" />

            <div className="art-card">
              <Calculator size={34} />
              <div className="art-line long" />
              <div className="art-line" />
              <div className="art-amount">₹ EMI</div>
            </div>
          </div>
        </section>

        <section className="calculator-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow dark">
                CALCULATE YOUR EMI
              </span>

              <h2>Loan details</h2>

              <p>
                Enter your loan details to calculate
                your monthly instalment.
              </p>
            </div>

            <button
              className="reset-button"
              type="button"
              onClick={handleReset}
            >
              <RotateCcw size={15} />
              Reset
            </button>
          </div>

          <div className="calculator-grid">
            <form
              className="input-panel"
              onSubmit={handleCalculate}
            >
              <label className="field-label" htmlFor="loanAmount">
                Loan amount
              </label>

              <div className="input-wrap">
                <IndianRupee size={18} />

                <input
                  id="loanAmount"
                  name="amount"
                  type="number"
                  min="1"
                  step="1"
                  value={amount}
                  onChange={handleChange}
                  placeholder="Enter loan amount"
                  required
                />
              </div>

              <div className="helper-row">
                <span>Minimum ₹1</span>
                <span>Principal amount</span>
              </div>

              <label className="field-label" htmlFor="interestRate">
                Annual interest rate
              </label>

              <div className="input-wrap">
                <Percent size={18} />

                <input
                  id="interestRate"
                  name="rate"
                  type="number"
                  min="0"
                  max="100"
                  step="any"
                  value={rate}
                  onChange={handleChange}
                  placeholder="e.g. 10.5"
                  required
                />
              </div>

              <div className="helper-row">
                <span>0% – 100%</span>
                <span>Per annum</span>
              </div>

              <label className="field-label" htmlFor="loanTenure">
                Loan tenure
              </label>

              <div className="input-wrap">
                <CalendarDays size={18} />

                <input
                  id="loanTenure"
                  name="tenure"
                  type="number"
                  min="0.0833333333"
                  max="30"
                  step="any"
                  value={tenure}
                  onChange={handleChange}
                  placeholder="e.g. 5"
                  required
                />

                <span className="input-suffix">Years</span>
              </div>

              <div className="helper-row">
                <span>1 month – 30 years</span>
                <span>Repayment period</span>
              </div>

              <p className="form-note">
                Decimal tenures are converted to the nearest
                whole month.
              </p>

              {error && (
                <p className="error-message" role="alert">
                  {error}
                </p>
              )}

              <button className="calculate-button" type="submit">
                Calculate EMI
                <ChevronRight size={18} />
              </button>

              <p className="form-note">
                Your values are used only for this calculation.
              </p>
            </form>

            <aside
              className="result-panel"
              aria-live="polite"
              aria-atomic="true"
            >
              <div className="result-top">
                <span className="result-icon">
                  <Calculator size={20} />
                </span>

                <span className="result-label">
                  YOUR MONTHLY EMI
                </span>
              </div>

              {result ? (
                <>
                  <div className="emi-value">
                    {currency.format(result.emi)}
                    <span>/ month</span>
                  </div>

                  <p className="result-caption">
                    This is your estimated fixed monthly
                    instalment.
                  </p>

                  <div className="result-divider" />

                  <div className="breakdown-row">
                    <span>Loan amount</span>
                    <strong>
                      {currency.format(result.principal)}
                    </strong>
                  </div>

                  <div className="breakdown-row">
                    <span>Total interest</span>
                    <strong>
                      {currency.format(result.totalInterest)}
                    </strong>
                  </div>

                  <div className="breakdown-row total-row">
                    <span>Total repayment</span>
                    <strong>
                      {currency.format(result.totalPayment)}
                    </strong>
                  </div>

                  <div
                    className="payment-bar"
                    aria-label="Principal and interest breakdown"
                  >
                    <span
                      style={{
                        width: `${principalPercentage}%`,
                      }}
                    />
                  </div>

                  <div className="bar-legend">
                    <span>
                      <i className="principal-dot" />
                      Principal ({principalPercentage.toFixed(1)}%)
                    </span>

                    <span>
                      <i className="interest-dot" />
                      Interest ({interestPercentage.toFixed(1)}%)
                    </span>
                  </div>

                  <div className="tenure-note">
                    Repayment period:{' '}
                    <strong>
                      {result.months} monthly instalments
                    </strong>
                  </div>
                </>
              ) : (
                <div className="empty-result">
                  <Calculator size={32} />

                  <strong>Your EMI will appear here</strong>

                  <span>
                    Enter valid loan details and select
                    "Calculate EMI".
                  </span>
                </div>
              )}
            </aside>
          </div>
        </section>

        <section className="info-strip">
          <div className="info-icon">
            <ShieldCheck size={21} />
          </div>

          <div>
            <strong>Know before you borrow</strong>

            <p>
              This calculator provides an estimate.
              Your lender may apply different rates,
              fees or terms.
            </p>
          </div>
        </section>
      </main>

      <footer>
        <span>
          © {new Date().getFullYear()} Credit Samadhaan
          · EMI Calculator
        </span>

        <span>
          Made to make loan planning simpler.
        </span>
      </footer>
    </div>
  );
}
