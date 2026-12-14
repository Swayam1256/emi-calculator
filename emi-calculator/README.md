# EMI Calculator

A responsive React + Vite EMI calculator built for the Credit Samadhaan sample assessment.

## Features
- Loan amount, annual interest rate, and tenure inputs
- Monthly EMI calculation using the reducing-balance formula
- Total interest and total repayment breakdown
- Principal/interest visual breakdown
- Input validation and reset button
- Responsive layout for mobile and desktop
- Handles 0% interest separately

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

The calculator uses annual interest divided by 12 to derive the monthly rate. Tenure is entered in years and converted to monthly instalments.
