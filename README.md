
<div align="center">

# 💰 EMI Calculator

### Calculate Smarter. Plan Better. Borrow Responsibly.

A modern, responsive EMI Calculator built with React to help users estimate monthly loan payments, understand interest costs, and plan their finances with confidence.

<br/>

![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Styling-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-Build_Tool-646CFF?style=for-the-badge&logo=vite&logoColor=white)

<br/>

**[View Repository](https://github.com/Swayam1256/emi-calculator)**

</div>

---

## ✨ Overview

The **EMI Calculator** is a simple and user-friendly financial tool that calculates the Equated Monthly Instalment (EMI) for a loan based on three key inputs:

- Loan Amount
- Annual Interest Rate
- Loan Tenure

It also provides a detailed payment breakdown, helping users understand how much they will pay in principal and interest over the loan period.

## 🚀 Features

| Feature | Description |
|---|---|
| 💵 EMI Calculation | Calculates monthly instalments using the standard EMI formula. |
| 📊 Payment Breakdown | Displays principal amount, total interest, and total payment. |
| 🇮🇳 INR Formatting | Displays monetary values in Indian Rupee format. |
| ⚡ Instant Results | Calculates EMI based on user-provided inputs. |
| 🛡️ Input Validation | Handles invalid and empty input values. |
| 🔄 Reset Functionality | Clears all input fields and calculated results. |
| 📱 Responsive UI | Designed to work across different screen sizes. |
| 0️⃣ Zero Interest Support | Handles loans with a zero-percent interest rate. |

## 🧮 EMI Calculation Formula

The calculator uses the standard reducing-balance EMI formula:

<div align="center">

\[
EMI = \frac{P \times R \times (1+R)^N}{(1+R)^N-1}
\]

</div>

**Where:**

- `P` = Principal Loan Amount
- `R` = Monthly Interest Rate
- `N` = Loan Tenure in Months

Monthly interest rate:

\[
R = \frac{\text{Annual Interest Rate}}{12 \times 100}
\]

For a zero-interest loan:

\[
EMI = \frac{P}{N}
\]

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Component-based UI development |
| JavaScript (ES6+) | Application logic and calculations |
| CSS3 | Styling and responsive design |
| Vite | Development server and build tooling |
| Lucide React | Icons and visual elements |

## 📂 Project Structure

```text
emi-calculator/
│
├── public/
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Getting Started

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone https://github.com/Swayam1256/emi-calculator.git
```

**2. Navigate to the project directory**

```bash
cd emi-calculator
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Visit the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## 🎯 Use Cases

- Estimating monthly home loan payments.
- Calculating personal loan EMIs.
- Understanding total interest payable.
- Comparing loan amounts and repayment tenures.
- Planning monthly financial commitments.

> **Disclaimer:** This calculator provides estimated EMI values for informational purposes. Actual loan terms, charges, and repayment amounts may vary depending on the lender.

---

## 👨‍💻 Author

<div align="center">

### Swayam Samarpan Ray

B.Tech – Computer Science and Engineering

[![GitHub](https://img.shields.io/badge/GitHub-Swayam1256-181717?style=for-the-badge&logo=github)](https://github.com/Swayam1256)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/swayam-samarpan-ray-6b306b371/)

<br/>

**Built with ❤️ using React**

</div>
