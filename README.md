# Mortgage Calculator

A simple React mortgage calculator that estimates a monthly mortgage payment based on loan balance, annual interest rate, and loan term.

## Overview

This project was built as part of the React 100 curriculum. The goal was to practice React fundamentals, including controlled inputs, `useState`, click events, calculation logic, and CSS styling.

Users can enter a loan balance, interest rate, and loan term, then click **Calculate** to display the estimated monthly mortgage payment.

## Features

- Loan balance input
- Interest rate input
- Loan term dropdown with 15-year and 30-year options
- Calculate button
- Monthly payment output
- React state management with `useState`
- Styled with CSS
- Passes provided project tests

## Wireframe

A wireframe was created before coding to plan the layout, component tree, state, props, and event flow.

The planned component structure was:

```text
<App />
├── <Header />
├── <CalculatorForm />
│   ├── <InputField /> - Loan Balance
│   ├── <InputField /> - Interest Rate
│   ├── <SelectField /> - Loan Term
│   └── <Button /> - Calculate
└── <OutputDisplay />
```

## How It Works

The app stores the user’s input in React state:

- `balance`
- `rate`
- `term`
- `output`

When the user clicks **Calculate**, the app uses the mortgage payment formula to calculate the estimated monthly payment.

```text
M = P[r(1 + r)^n] / [(1 + r)^n - 1]
```

Where:

- `M` = monthly payment
- `P` = loan balance
- `r` = monthly interest rate
- `n` = number of monthly payments

The app converts the annual interest rate into a monthly interest rate by dividing by `100` and then by `12`.

The app converts the loan term from years into months by multiplying the selected term by `12`.

The final payment is formatted to two decimal places and displayed in the output area.

## Technologies Used

- React
- JavaScript
- CSS
- Vite
- Vitest

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the app in your browser:

```text
http://localhost:5173/
```

Run tests:

```bash
npm test
```

## Project Status

Complete. The app passes all provided tests.

## Author

Kenneth Carter