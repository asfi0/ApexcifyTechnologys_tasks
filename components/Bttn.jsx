import React from "react";
import "../styles/Bttn.css";

const Button = ({ value, onClick, type = "default", span = 1 }) => {
  const buttonClass = `calculator-button button-${type} ${
    span === 2 ? "button-span-2" : ""
  }`;

  return (
    <button
      onClick={() => onClick(value)}
      className={buttonClass}
      aria-label={value}
    >
      {value}
    </button>
  );
};

export default Button;