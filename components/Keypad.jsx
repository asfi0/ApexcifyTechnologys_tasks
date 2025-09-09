import React from "react";
import Button from "./Bttn.jsx";
import "../styles/Keypad.css";

const Keypad = ({ onButtonClick }) => {
  const buttons = [
    { value: "C", type: "clear" },
    { value: "⌫", type: "special" },
    { value: "%", type: "operator" },
    { value: "÷", type: "operator" },
    { value: "7", type: "default" },
    { value: "8", type: "default" },
    { value: "9", type: "default" },
    { value: "×", type: "operator" },
    { value: "4", type: "default" },
    { value: "5", type: "default" },
    { value: "6", type: "default" },
    { value: "−", type: "operator" },
    { value: "1", type: "default" },
    { value: "2", type: "default" },
    { value: "3", type: "default" },
    { value: "+", type: "operator" },
    { value: "0", type: "default", span: 2 },
    { value: ".", type: "default" },
    { value: "=", type: "equals" },
  ];

  return (
    <div className="keypad-container">
      {buttons.map((button, index) => (
        <Button
          key={index}
          value={button.value}
          onClick={onButtonClick}
          type={button.type}
          span={button.span || 1}
        />
      ))}
    </div>
  );
};

export default Keypad;
