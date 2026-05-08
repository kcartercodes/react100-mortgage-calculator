import { useState } from "react";
import "./App.css";

function App() {
  const [balance, setBalance] = useState("");
  const [rate, setRate] = useState("");
  const [term, setTerm] = useState("15");
  const [output, setOutput] = useState("");

  const calculate = (balance, rate, term) => {
    const principle = Number(balance);
    const monthlyRate = Number(rate) / 100 / 12;
    const numberOfPayments = Number(term) * 12;

    const monthlyPayment = (principle * monthlyRate * (1 + monthlyRate) ** numberOfPayments) / ((1 + monthlyRate) ** numberOfPayments - 1);

    setOutput(`$${monthlyPayment.toFixed(2)} is your payment`);
  };

  return (
    <>
      <h1>Mortgage Calculator</h1>

      <div className="calculator">
        <div className="form-row">
          <label htmlFor="balance">Loan Balance</label>
          <input id="balance" data-testid="balance" type="number" value={balance} onChange={(event) => setBalance(event.target.value)} />
        </div>

        <div className="form-row">
          <label htmlFor="rate">Interest Rate (%)</label>
          <input id="rate" data-testid="rate" type="number" step="0.01" value={rate} onChange={(event) => setRate(event.target.value)} />
        </div>

        <div className="form-row">
          <label htmlFor="term">Loan Term (years)</label>
          <select id="term" data-testid="term" value={term} onChange={(event) => setTerm(event.target.value)}>
            <option value="15">15</option>
            <option value="30">30</option>
          </select>
        </div>

        <button data-testid="submit" onClick={() => calculate(balance, rate, term)}>Calculate</button>

        <div id="output" data-testid="output" className={output ? "output" : ""}>
          {output}
        </div>

      </div>
    </>
  );
}

export default App;