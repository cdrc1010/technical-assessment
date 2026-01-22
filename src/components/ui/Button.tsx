import React from "react";

type ButtonProps = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  style?: React.CSSProperties;
};

const Button: React.FC<ButtonProps> = ({ label, onClick, disabled, style }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      style={{ padding: "10px", width: "100%", marginTop: "12px", ...style }}
    >
      {label}
    </button>
  );
};

export default Button;
