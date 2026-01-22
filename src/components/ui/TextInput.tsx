import React from "react";

export type InputProps = {
  value: string;
  placeholder?: string;
  onValueChange: (value: string) => void;
  style?: React.CSSProperties;
};

const TextInput: React.FC<InputProps> = ({
  value,
  placeholder,
  onValueChange,
  style,
}) => {
  return (
    <input
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onValueChange(e.target.value)}
      style={{ padding: "8px", width: "100%", ...style }}
    />
  );
};

export default TextInput;
