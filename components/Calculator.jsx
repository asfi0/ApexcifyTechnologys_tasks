import React, { useState, useEffect } from "react";
import Display from "./Display";
import Keypad from "./Keypad";
import "../styles/Calculator.css";

const Calculator = () => {
  const [display, setDisplay] = useState("0");
  const [expression, setExpression] = useState("");
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);
  const [lastCalculation, setLastCalculation] = useState(null);

  const calculate = (firstValue, secondValue, operation) => {
    const first = parseFloat(firstValue);
    const second = parseFloat(secondValue);

    switch (operation) {
      case "+":
        return (first + second).toString();
      case "−":
      case "-":
        return (first - second).toString();
      case "×":
      case "*":
        return (first * second).toString();
      case "÷":
      case "/":
        return second === 0 ? "Error" : (first / second).toString();
      case "%":
        return (first % second).toString();
      default:
        return secondValue;
    }
  };

  const formatDisplay = (value) => {
    if (value === "Error") return value;
    const num = parseFloat(value);
    if (isNaN(num)) return value;
    return value.length > 12 ? num.toPrecision(10).toString() : value;
  };

  const handleNumber = (num) => {
    if (waitingForNewValue) {
      setDisplay(num);
      setWaitingForNewValue(false);
    } else if (display.length < 15) {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  const handleDecimal = () => {
    if (waitingForNewValue) {
      setDisplay("0.");
      setWaitingForNewValue(false);
    } else if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  const handleOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
      setExpression(`${inputValue} ${nextOperation}`);
    } else if (operation && !waitingForNewValue) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(formatDisplay(newValue));
      setPreviousValue(parseFloat(newValue));
      setExpression(`${formatDisplay(newValue)} ${nextOperation}`);
    } else {
      setExpression(`${previousValue} ${nextOperation}`);
    }

    setWaitingForNewValue(true);
    setOperation(nextOperation);
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setExpression(`${previousValue} ${operation} ${inputValue} =`);
      setDisplay(formatDisplay(newValue));
      setLastCalculation({ value: inputValue, operation });
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);
    } else if (lastCalculation) {
      const newValue = calculate(display, lastCalculation.value, lastCalculation.operation);
      setExpression(`${display} ${lastCalculation.operation} ${lastCalculation.value} =`);
      setDisplay(formatDisplay(newValue));
      setWaitingForNewValue(true);
    }
  };

  const handleClear = () => {
    setDisplay("0");
    setExpression("");
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
    setLastCalculation(null);
  };

  const handleBackspace = () => {
    if (!waitingForNewValue && display !== "0") {
      setDisplay(display.slice(0, -1) || "0");
    }
  };

  const handlePercentage = () => {
    const value = parseFloat(display);
    if (previousValue !== null && operation) {
      setDisplay(formatDisplay(((previousValue * value) / 100).toString()));
    } else {
      setDisplay(formatDisplay((value / 100).toString()));
    }
  };

  const handleButtonClick = (value) => {
    switch (value) {
      case "C":
        handleClear();
        break;
      case "⌫":
        handleBackspace();
        break;
      case "=":
        handleEquals();
        break;
      case ".":
        handleDecimal();
        break;
      case "%":
        handlePercentage();
        break;
      case "+":
      case "−":
      case "×":
      case "÷":
        handleOperation(value);
        break;
      default:
        handleNumber(value);
    }
  };

  useEffect(() => {
    const handleKeyPress = (event) => {
      const { key } = event;
      if (["Enter", "Backspace", "Delete", "Escape", "/"].includes(key)) {
        event.preventDefault();
      }
      if (key >= "0" && key <= "9") handleNumber(key);
      else if (key === ".") handleDecimal();
      else if (key === "+") handleOperation("+");
      else if (key === "-") handleOperation("−");
      else if (key === "*") handleOperation("×");
      else if (key === "/") handleOperation("÷");
      else if (key === "%") handlePercentage();
      else if (key === "Enter" || key === "=") handleEquals();
      else if (key === "Backspace") handleBackspace();
      else if (key === "Escape" || key === "Delete" || key.toLowerCase() === "c") handleClear();
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [display, previousValue, operation, waitingForNewValue, lastCalculation]);

  return (
    <div className="calculator">
      <Display value={display} expression={expression} />
      <Keypad onButtonClick={handleButtonClick} />
    </div>
  );
};

export default Calculator;
