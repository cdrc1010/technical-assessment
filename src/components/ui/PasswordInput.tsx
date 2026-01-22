import React from "react";
import type { InputProps } from "./TextInput";

const PasswordInput: React.FC<InputProps> = ({
  value,
  placeholder,
  onValueChange,
  style,
}) => {
  return (
    <input
      type="password"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onValueChange(e.target.value)}
      style={{ padding: "8px", width: "100%", ...style }}
    />
  );
};

export default PasswordInput;
