import React from "react";

type ErrorMessageProps = {
  message?: string;
};

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div style={{ color: "red", fontSize: "12px", marginTop: "4px" }}>
      {message}
    </div>
  );
};

export default ErrorMessage;
