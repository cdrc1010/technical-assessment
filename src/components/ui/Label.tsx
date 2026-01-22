import React from "react";

type LabelProps = {
  htmlFor: string;
  text: string;
  style?: React.CSSProperties;
};

const Label: React.FC<LabelProps> = ({ htmlFor, text, style }) => {
  return (
    <label
      htmlFor={htmlFor}
      style={{ display: "block", marginBottom: "4px", ...style }}
    >
      {text}
    </label>
  );
};

export default Label;
