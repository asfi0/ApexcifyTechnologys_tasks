import React from "react";
import Calculator from "../components/Calculator.jsx";
import "./App.css";

const App = () => {
  return (
    <div className="app-container">
      <div className="calculator-wrapper">
        <h1 className="calculator-title">Calculator</h1>
        <Calculator />
        <div className="keyboard-instructions">
          <p className="keyboard-title">Keyboard Shortcuts</p>
          <div className="keyboard-shortcuts">
            <span className="shortcut-badge">0-9: Numbers</span>
            <span className="shortcut-badge">+−×÷: Operations</span>
            <span className="shortcut-badge">Enter: Equals</span>
            <span className="shortcut-badge">Backspace: Delete</span>
            <span className="shortcut-badge">Esc/C: Clear</span>
            <span className="shortcut-badge">.: Decimal</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
